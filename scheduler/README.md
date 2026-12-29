# Convert&Co Instagram scheduler

App: https://convertandco.github.io/mediakit/scheduler/
Publishing runs from `.github/workflows/publish.yml` every 15 minutes (IST times in schedule.json).

Two steps only the account owner can do:
1. Meta token (instagram_business_basic + instagram_business_content_publish) saved as the
   repository secret `IG_TOKEN`. Then Actions > Publish to Instagram > Run workflow > check-token.
2. A fine-grained GitHub token for this repository only (Contents: read and write), typed into
   the app under Connection. It stays in that browser.

Statuses: missed = more than 6 hours overdue, not posted. check = Meta did not confirm; look at
Instagram before rescheduling. Meta tokens expire after about 60 days.
