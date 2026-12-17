# Daily update job

`com.innovateanimalag.chartbook` runs `update_chartbook.sh` at 2:30 PM Pacific every day. One run
covers the egg and broiler pages, because both read `docs/data.json`. The steps and safety checks are
described at the top of `src/chartbook/daily_update.py`.

Install or update the schedule:

```bash
sed -e "s#__PROJECT_DIR__#$PWD#" -e "s#__HOME__#$HOME#" deploy/com.innovateanimalag.chartbook.plist.template \
  > ~/Library/LaunchAgents/com.innovateanimalag.chartbook.plist
launchctl bootout gui/$(id -u)/com.innovateanimalag.chartbook 2>/dev/null
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.innovateanimalag.chartbook.plist
```

- Run it now: `launchctl kickstart gui/$(id -u)/com.innovateanimalag.chartbook`
- Test without publishing: `./update_chartbook.sh --dry-run`
- Log: `~/egg_broiler_chartbook.log`
- Turn it off: `launchctl bootout gui/$(id -u)/com.innovateanimalag.chartbook`

The job publishes only `docs/data.json`. After changing page code, run `python3 build.py`, commit and
push yourself: until you do, the job keeps refreshing data but holds publishing and shows an alert.
`build.py` also refreshes the CSV snapshots in `docs/data/`, which the daily job leaves alone.

API keys come from `~/.zshrc` (`MARS_API_KEY`, `NASS_API_KEY`, `CENSUS_API_KEY`) and `.env`
(`FRED_API_KEY`, `CME_FEED_GOOGLE_SHEET_ID`).
