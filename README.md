# Night-Shift Agents

A tech-debt night crew agent team powered by Node.js, Omega SDK (`@future-agi/omega-core`, `@future-agi/omega-sdk`, `@future-agi/omega-memory`), and SonarQube Cloud.

## Features

1. **Scanner Agent**: Reads open issues for this repository's SonarQube Cloud project through the SonarQube API and picks safe, small issues.
2. **Fixer Agent**: Hands each chosen issue to Tirion by running `tirion --prompt` as a command, then runs the test suite and checks the result with retry and backoff logic.
3. **Reporter Agent**: Writes a comprehensive morning report in `reports/` listing what was fixed, what failed, and what needs human attention.
4. **Durable Persistence & Pacing**: Saves progress to disk after every step so restarted processes resume seamlessly from their last saved step, with timestamped logs in `runs/`.

## Setup & Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in your SonarQube Cloud credentials in `.env`:
   - `SONAR_ORGANIZATION=pragyatank16`
   - `SONAR_PROJECT_KEY=pragyatank16_night-shift-agents`
   - `SONAR_TOKEN=<your-sonar-token>`

## Installation & Running

Install dependencies:
```bash
npm install
```

Run tests:
```bash
npm test
```

### Demo Mode (Fixture Mode)

If SonarQube credentials (`SONAR_TOKEN`) are missing or you want to run a local offline demonstration against sample tech-debt issues (`fixtures/issues.json`), enable fixture mode:

```bash
# In PowerShell:
$env:FIXTURE_MODE='true'
npm run night-shift
```

### Running the Night Shift Crew

Run the night crew agent team with 3-minute pacing between tasks, logging to `runs/`, generating markdown morning reports in `reports/`, and stopping cleanly on rate limits / quota errors:

```bash
npm run night-shift
```
