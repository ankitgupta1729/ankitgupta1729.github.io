#!/usr/bin/env bash
# Decides whether the live site needs an update. Run by .github/workflows/freshness.yml. Needs gh, curl and jq, and SITE and GH_REPO.
set -u
now=${NOW:-$(date +%s)}
# GitHub pauses schedules in quiet repositories after 60 days. Enabling them again resets that clock.
for w in deploy.yml keep-awake.yml freshness.yml links.yml; do gh api -X PUT "repos/$GH_REPO/actions/workflows/$w/enable" --silent || true; done
state=$(curl -fsS --retry 3 --max-time 30 "$SITE/news/updated.json?t=$now" || true)
updated=$(jq -r '.updated // empty' <<<"$state" 2>/dev/null); digest=$(jq -r '.digest // empty' <<<"$state" 2>/dev/null)
today=$(TZ=Asia/Kolkata date -d "@$now" +%F); hour=$((10#$(TZ=Asia/Kolkata date -d "@$now" +%H)))
if [ -n "$updated" ]; then age=$(( (now - $(date -d "$updated" +%s)) / 60 )); else age=150; fi # no answer: try an update, but raise no alarm
late=no; [ -n "$updated" ] && [ "$digest" != "$today" ] && [ "$hour" -ge 4 ] && late=yes
echo "Last update: ${updated:-unknown}, $age minutes ago. Newsletter: ${digest:-unknown}, today is $today. Late: $late"
if [ "$age" -ge 120 ] || [ "$late" = yes ]; then
  # A build that is running, or began in the last 25 minutes, is left to finish: a second one would cancel it.
  last=$(gh run list -w deploy.yml -L 1 --json createdAt,status -q '.[0] | "\(.status) \(.createdAt)"')
  since=$(( (now - $(date -d "${last#* }" +%s 2>/dev/null || echo 0)) / 60 ))
  if [ "${last%% *}" != completed ] && [ "$since" -lt 60 ] || [ "$since" -lt 25 ]; then echo "A build began $since minutes ago. Waiting for it."; else echo "Starting an update"; gh workflow run deploy.yml --ref main; fi
fi
alarm() { # title, body, still wrong?
  local open; open=$(gh issue list --state open --search "in:title \"$1\"" --json number -q '.[0].number')
  if [ "$3" = yes ] && [ -z "$open" ]; then gh issue create --title "$1" --body "$2"; fi
  if [ "$3" = no ] && [ -n "$open" ]; then gh issue close "$open" --comment "It is working again."; fi
}
[ -n "$updated" ] || exit 0
help="Restarting the update hasn't helped. Open the Actions tab and look at the latest run of **Publish the site**. This issue closes by itself once things work again."
alarm "The news has stopped updating" "The live site's headlines are more than a day old. $help" "$([ "$age" -ge 1440 ] && echo yes || echo no)"
alarm "Today's newsletter is late" "It is after 9 in the morning in India and today's issue isn't on the site, so no email has gone out. $help" "$([ "$late" = yes ] && [ "$hour" -ge 9 ] && echo yes || echo no)"
