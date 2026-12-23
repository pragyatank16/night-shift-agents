# Night Shift Agents

A small team of AI agents that works through a tech-debt backlog overnight. Built for the WeMakeDevs **Night Shift** hackathon with **Tirion** (Sonar's coding agent), **Omega** (Future AGI's agent framework) and **SonarQube Cloud**.

- **Scanner**: loads the list of open code-quality issues (from SonarQube Cloud, or from a local fixture file in demo mode) and queues them.
- **Fixer**: hands each issue to Tirion with `tirion --prompt`, then runs the test suite and compares the target file before and after.
- **Reporter**: writes a morning report to `reports/`.
- **Orchestrator** (`src/night-shift.js`): runs the three agents in a loop for `RUN_HOURS`, waits between issues to stay under API limits, retries on network errors, saves progress after every issue so a stopped run can resume, and logs why it exited.

## Tools used

| Tool | How it was used |
|---|---|
| Tirion | Built this project, and is launched by the Fixer for every fix. |
| Omega (`@future-agi/omega-core`, `-sdk`, `-memory`) | `omega-memory` (`FileMemoryStore`, `createMemoryRecord`) saves each agent's memory to `runs/*-memory.json`. The agents also import `agent`, `runAgent` and `tool` from `omega-core`. The orchestration loop itself is plain Node.js. |
| SonarQube Cloud (free plan) | Analyzes `main`; the quality gate is **Passed** on `main`. Tirion's Vortex checks are not available on the free plan, so they were not used. |
| Gemini (free tier API key) | The model behind Tirion (`gemini-3.5-flash-lite`). |

## How Tirion is launched

The Fixer starts Tirion with `execFileSync`, `shell: false`, an absolute path from `TIRION_BIN`, and an allow-list of environment variables (no `PATH` is passed to the child process). This was done to satisfy SonarQube's rules about process launching.

## Setup

Requires Node.js 22.18 or newer and Tirion.

```bash
npm install
cp .env.example .env     # PowerShell: Copy-Item .env.example .env
```

Edit `.env`:

```
SONAR_ORGANIZATION=pragyatank16
SONAR_PROJECT_KEY=pragyatank16_night-shift-agents
SONAR_TOKEN=            # only needed to read real issues from SonarQube
TIRION_BIN=             # full path to tirion, e.g. C:\Users\<you>\AppData\Local\Programs\tirion\tirion.exe
```

Never commit `.env`; it is in `.gitignore`.

## Run

```bash
npm test
```

Demo mode (no SonarQube token needed). PowerShell:

```powershell
$env:FIXTURE_MODE="true"
$env:MAX_ISSUES="25"
$env:PACING_MS="900000"    # 15 minutes between issues
$env:RUN_HOURS="6"
npm run night-shift
```

| Setting | Meaning |
|---|---|
| `FIXTURE_MODE` | `true` loads issues from `fixtures/issues.json` instead of SonarQube. |
| `MAX_ISSUES` | How many issues to process (the code default is 5). |
| `PACING_MS` | Wait between issues, to stay under API request limits. |
| `RUN_HOURS` | How long the loop keeps running (default 6). |

Logs go to `runs/`, progress to `runs/night-shift-state.json`, and the morning report to `reports/`. All log timestamps are **UTC** (IST = UTC + 5:30).

### Demo input (fixtures)

The repository had no real SonarQube issues to fix, so `fixtures/issues.json` lists 25 sample issues over small JavaScript files. The sample files under `fixtures/sample-code/` contain deliberate flaws, so they are kept out of this repository (they would fail the quality gate). Only the fixes that are shown in the logs are described below.

## Honest account of the overnight run

All times are IST, from the logs in `runs/`.

- **Earlier attempt (Dec 21):** stopped when the free API key reached its daily limit (`runs/night-shift-2026-12-21.log`).
- **Dec 23, 2:06 AM:** the main run started (`runs/night-shift-2026-12-22.log`, because file names use UTC dates).
- **2:53 AM and 3:09 AM:** `sq101.js` and `sq102.js` were fixed by Tirion through the Fixer (file edit times match the log).
- **3:13 AM:** I stopped the run with Ctrl+C to check progress (`Exit reason: SIGINT received`).
- **3:18 AM:** I started it again. This time the state file was empty (`Resuming: skipping 0 completed issues`), so issues 001–004 were processed a second time. I have not found the cause.
- **About 4:10–4:25 AM:** the free Gemini key hit its limit of 500 requests per day (`RESOURCE_EXHAUSTED`). For the rest of the run the agents logged the failures, waited and retried.
- **9:28 AM:** the run ended on its own with `FINAL EXIT REASON: RUN_HOURS elapsed` and wrote the morning report. The second segment ran **6 h 9 min** (3:18 AM to 9:28 AM) with no input from me. Most of that time was spent hitting the quota limit, not fixing code.

### Pull-the-plug test

During a trial run I stopped the process while it was working on SQ-FIX-003. On restart the log shows:

`Resuming: skipping 2 completed issues, continuing with SQ-FIX-003`

This is in `runs/night-shift-2026-12-22-trial.log`.

### Known bugs (found after the run, not fixed)

1. **Failed issues were stored in `completedIssues`.** The final state file shows 3 successes (all "already fixed, no change") and 21 failures, yet `completedIssues` lists failed issues too, so a new run would skip them.
2. **Wrong change detection for fixture files.** The log says `did not change` for SQ-FIX-101 although `sq101.js` was changed. The before/after hash check looks at the wrong file for fixture issues.
3. **The morning report is misleading.** `reports/morning-report-2026-12-23.md` lists issues 001–003 as "Fixed", but they were already fixed in earlier runs.
4. **The state file started empty after the 3:18 AM restart**, which overwrote the earlier results for 101 and 102. The real evidence for those two fixes is the file contents and the first segment of the log.

I left the logs and the report exactly as they were written, and did not edit them.

## Project layout

```
src/night-shift.js      orchestrator loop, pacing, retries, exit-reason logging
src/agents/             scanner.js, fixer.js, reporter.js
src/utils/              logger.js, state.js
src/sample/             small sample module with tests (run by npm test)
fixtures/issues.json    demo issue list
runs/                   logs, state files, Omega memory files
reports/                morning reports
```

## License

MIT
