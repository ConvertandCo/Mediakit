#!/usr/bin/env python3
"""Publish the next due item in schedule.json through Meta's Instagram API.

  python publisher.py           dry run: show what is due
  python publisher.py --check   test the token, post nothing
  python publisher.py --commit  publish (used by the GitHub workflow)

The app writes schedule.json. Only this script writes state.json.
"""
import argparse, datetime as dt, json, os, subprocess, sys, time
from pathlib import Path
import requests

# Unified Login (system user) tokens start with EAA and use graph.facebook.com; Instagram Login tokens use graph.instagram.com.
UNIFIED = os.environ.get("IG_TOKEN", "").startswith("EAA")
API = os.environ.get("IG_API") or f"https://graph.{'facebook' if UNIFIED else 'instagram'}.com/v26.0"
USERNAME = "convertandco"
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
ROOT = Path(__file__).parent
GRACE = dt.timedelta(hours=6)   # older than this is marked missed, so a late setup cannot flood the feed


class Failed(Exception):
    pass


def call(method, path, **params):
    params["access_token"] = os.environ["IG_TOKEN"]
    try:
        r = requests.request(method, f"{API}/{path}", params=params, timeout=60)
    except requests.RequestException as e:          # its message contains the token, so keep only the type
        raise Failed(f"network error ({type(e).__name__})") from None
    if not r.ok:
        raise Failed(f"Meta returned {r.status_code}: {r.text[:300]}")
    return r.json()


def account():
    """The Instagram account this token can post to: (id, username)."""
    if not UNIFIED:
        me = call("GET", "me", fields="user_id,username")
        return me["user_id"], me.get("username")
    found = call("GET", "me/assigned_instagram_accounts", fields="id,username").get("data", [])
    for a in found:
        if a.get("username") == USERNAME:      # never post to any other account
            return a["id"], a["username"]
    raise Failed(f"@{USERNAME} is not assigned to this token. Assigned: {[a.get('username') for a in found]}")


def load(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def save_state(state, push, message):
    (ROOT / "state.json").write_text(json.dumps(state, indent=1, ensure_ascii=False), encoding="utf-8")
    if not push:
        return
    git = lambda *a: subprocess.run(["git", "-C", str(ROOT), *a]).returncode
    git("add", "state.json")
    git("commit", "-m", message)
    for _ in range(3):
        if git("pull", "--rebase") == 0 and git("push") == 0:
            return
        time.sleep(5)
    sys.exit("Could not save state.json to GitHub. Stopping.")


def wait(box):
    for _ in range(60):
        status = call("GET", box, fields="status_code").get("status_code")
        if status == "FINISHED":
            return box
        if status in ("ERROR", "EXPIRED"):
            raise Failed(f"media processing {status}")
        time.sleep(float(os.environ.get("IG_POLL", "10")))
    raise Failed("media still processing after 10 minutes")


def build(uid, item):
    new = lambda **kw: call("POST", f"{uid}/media", **kw)["id"]
    caption, media = item["caption"], item["media"]
    if item["type"] == "reel":
        return wait(new(media_type="REELS", video_url=media[0], caption=caption, share_to_feed="true"))
    if item["type"] == "image":
        return wait(new(image_url=media[0], caption=caption))
    kids = [wait(new(image_url=u, is_carousel_item="true")) for u in media]
    return wait(new(media_type="CAROUSEL", children=",".join(kids), caption=caption))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--commit", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--push", action="store_true")
    a = ap.parse_args()
    if not os.environ.get("IG_TOKEN"):
        print("IG_TOKEN secret is not set yet. Nothing done."); return

    if a.check:
        try:
            print("Token works for", account()[1]); return
        except Failed as e:
            sys.exit(str(e))

    state = load("state.json")
    now = dt.datetime.now(IST)
    due, changed = [], False
    for item in sorted(load("schedule.json"), key=lambda i: i["at"]):
        when = dt.datetime.fromisoformat(item["at"]).replace(tzinfo=IST)
        if item["id"] in state or when > now:
            continue
        if now - when > GRACE:
            state[item["id"]] = {"status": "missed", "time": now.isoformat(timespec="minutes")}
            changed = True
        else:
            due.append(item)

    if not a.commit:
        print("Due now:", [i["id"] for i in due] or "nothing"); return
    if not due:
        if changed:
            save_state(state, a.push, "Mark missed posts")
        print("Nothing due."); return

    item = due[0]                                    # one per run
    def mark(status, **extra):
        state[item["id"]] = {"status": status, "time": dt.datetime.now(IST).isoformat(timespec="minutes"), **extra}
        save_state(state, a.push, f"{status}: {item['id']}")

    try:
        uid = account()[0]
        recent = call("GET", f"{uid}/media", fields="caption", limit=50).get("data", [])
        if any((p.get("caption") or "").strip() == item["caption"].strip() for p in recent):
            mark("published", note="already on Instagram"); return
        box = build(uid, item)
    except Failed as e:                              # nothing was published
        mark("failed", error=str(e)); sys.exit(str(e))

    mark("publishing")                               # recorded first, so a crash cannot cause a repeat
    try:
        done = call("POST", f"{uid}/media_publish", creation_id=box)
    except Failed as e:                              # may or may not have gone live
        mark("check", error=str(e)); sys.exit(str(e))
    mark("published", media_id=done["id"])


if __name__ == "__main__":
    main()
