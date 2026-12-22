/**
 * Night Shift Agents Orchestrator
 * Runs Scanner, Fixer, and Reporter continuously for RUN_HOURS (default 6),
 * handling network transients, pacing, and re-scanning.
 */
import { mkdirSync, writeFileSync, readFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
// load .env manually if present
try {
  const envContent = readFileSync(join(process.cwd(), '.env'), 'utf8');
  for (const line of envContent.split(/\r?\n/)) {
    const m = line.match(/^([^=]+)=(.*)$/);
    if (m && !process.env[m[1].trim()]) {
      process.env[m[1].trim()] = m[2].trim();
    }
  }
} catch {}
import { ScannerAgent } from './agents/scanner.js';
import { FixerAgent } from './agents/fixer.js';
import { ReporterAgent } from './agents/reporter.js';

class Logger {
  log(source, level, message, meta) {
    const timestamp = new Date().toISOString();
    const entry = `[${timestamp}] [${source.toUpperCase()}] [${level.toUpperCase()}] ${message} ${meta ? JSON.stringify(meta) : ''}`;
    console.log(entry);
    try {
      mkdirSync('runs', { recursive: true });
      const dateStr = new Date().toISOString().split('T')[0];
      writeFileSync(join('runs', `night-shift-${dateStr}.log`), entry + '\n', { flag: 'a', encoding: 'utf8' });
    } catch {}
  }
}

async function main() {
  const logger = new Logger();
  logger.log('Orchestrator', 'info', 'Starting Night Shift agent run...');

  const config = {
    org: process.env.SONAR_ORGANIZATION || 'pragyatank16',
    projectKey: process.env.SONAR_PROJECT_KEY || 'pragyatank16_night-shift-agents',
    token: process.env.SONAR_TOKEN || '',
    fixtureMode: process.env.FIXTURE_MODE === 'true' || !process.env.SONAR_TOKEN
  };

  const scanner = new ScannerAgent(logger, config);
  const fixer = new FixerAgent(logger);
  const reporter = new ReporterAgent(logger);

  const runHours = parseFloat(process.env.RUN_HOURS || '6');
  const startTime = Date.now();
  const maxRunTimeMs = runHours * 3600 * 1000;
  let exitReason = 'Completed normal execution time or finished pending issues';

  const handleExit = (reason) => {
    const timestamp = new Date().toISOString();
    const finalMsg = `[${timestamp}] [ORCHESTRATOR] [INFO] Exit reason: ${reason}`;
    console.log(finalMsg);
    try {
      mkdirSync('runs', { recursive: true });
      const dateStr = new Date().toISOString().split('T')[0];
      writeFileSync(join('runs', `night-shift-${dateStr}.log`), finalMsg + '\n', { flag: 'a', encoding: 'utf8' });
    } catch {}
  };

  process.on('SIGINT', () => {
    handleExit('SIGINT received');
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    handleExit('SIGTERM received');
    process.exit(0);
  });

  process.on('uncaughtException', (err) => {
    handleExit(`uncaughtException: ${err.message}`);
    process.exit(1);
  });

  process.on('unhandledRejection', (reason) => {
    handleExit(`unhandledRejection: ${reason}`);
    process.exit(1);
  });

  try {
    while (Date.now() - startTime < maxRunTimeMs) {
      let issues = [];
      try {
        issues = await scanner.scanIssues();
      } catch (err) {
        logger.log('Orchestrator', 'error', `Scanner failed: ${err.message}`);
        if (err.message.includes('quota') || err.message.includes('rate limit') || err.message.includes('429')) {
          logger.log('Orchestrator', 'error', 'Quota error detected. Stopping cleanly.');
          exitReason = 'Stopped cleanly on quota error';
          break;
        }
        // Wait 5 minutes before retrying scan on network error
        logger.log('Orchestrator', 'warn', 'Scanner network error, waiting 5 minutes before retry...');
        await new Promise(resolve => setTimeout(resolve, 300000));
        continue;
      }

      logger.log('Orchestrator', 'info', `Found ${issues.length} issues to process.`);

      if (issues.length === 0) {
        logger.log('Orchestrator', 'info', 'No issues pending. Re-scanning and sleeping for 5 minutes...');
        await new Promise(resolve => setTimeout(resolve, 300000));
        continue;
      }

      const results = [];
      const MAX_ISSUES = parseInt(process.env.MAX_ISSUES || '5', 10);
      const issuesToProcess = issues.slice(0, MAX_ISSUES);
      const totalIssues = issuesToProcess.length;

      // State management for resume logic
      const statePath = join('runs', 'night-shift-state.json');
      let state = {
        completedIssues: [],
        inProgressKey: null,
        attemptCounts: {},
        results: {}
      };

      try {
        if (readFileSync(statePath, 'utf8')) {
          state = JSON.parse(readFileSync(statePath, 'utf8'));
        }
      } catch {}

      const completedSet = new Set(state.completedIssues || []);
      let skippedCount = 0;

      // Filter issues: skip completed keys
      let filteredIssues = [];
      let inProgressIssue = null;

      for (const issue of issuesToProcess) {
        if (completedSet.has(issue.key)) {
          skippedCount++;
        } else if (state.inProgressKey === issue.key) {
          inProgressIssue = issue;
        } else {
          filteredIssues.push(issue);
        }
      }

      if (inProgressIssue) {
        filteredIssues.unshift(inProgressIssue);
      }

      const resumeKey = inProgressIssue ? inProgressIssue.key : (filteredIssues[0] ? filteredIssues[0].key : 'none');
      logger.log('Orchestrator', 'info', `Resuming: skipping ${skippedCount} completed issues, continuing with <${resumeKey}>`);

      const saveState = (currentState) => {
        try {
          mkdirSync('runs', { recursive: true });
          const tmpPath = `${statePath}.tmp`;
          writeFileSync(tmpPath, JSON.stringify(currentState, null, 2), 'utf8');
          renameSync(tmpPath, statePath);
        } catch (err) {
          logger.log('Orchestrator', 'error', `Failed to save state atomically: ${err.message}`);
        }
      };

      // Populate results with any previously completed results
      for (const key of state.completedIssues) {
        if (state.results && state.results[key]) {
          results.push(state.results[key]);
        }
      }

      for (let i = 0; i < filteredIssues.length; i++) {
        if (Date.now() - startTime >= maxRunTimeMs) {
          exitReason = 'RUN_HOURS elapsed';
          break;
        }

        const issue = filteredIssues[i];
        // Calculate real progress index (e.g. completedCount + 1 / totalIssues)
        const realIndex = state.completedIssues.length + 1;
        logger.log('Orchestrator', 'info', `Processing issue ${realIndex}/${totalIssues}: ${issue.key}`);

        // Mark in progress
        state.inProgressKey = issue.key;
        saveState(state);

        try {
          const result = await fixer.fixIssue(issue);
          results.push(result);
          state.completedIssues.push(issue.key);
          state.attemptCounts[issue.key] = result.attempts || 1;
          state.results[issue.key] = result;
          state.inProgressKey = null;
          saveState(state);
        } catch (err) {
          logger.log('Orchestrator', 'error', `Fixer failed on ${issue.key}: ${err.message}`);
          if (err.message.includes('quota') || err.message.includes('rate limit') || err.message.includes('429')) {
            logger.log('Orchestrator', 'error', 'Quota error detected during fix. Stopping cleanly.');
            exitReason = 'Stopped cleanly on quota error during fix';
            saveState(state);
            break;
          }
          const failResult = { success: false, issueKey: issue.key, error: err.message, attempts: 2, elapsed: 0, status: 'failed' };
          results.push(failResult);
          state.completedIssues.push(issue.key);
          state.attemptCounts[issue.key] = 2;
          state.results[issue.key] = failResult;
          state.inProgressKey = null;
          saveState(state);
        }

        // Quota-aware pacing: wait at least PACING_MS between issues (default 1800000ms / 30 minutes, or short for tests)
        if (i < filteredIssues.length - 1) {
          logger.log('Orchestrator', 'info', 'Quota-aware pacing: waiting between issues...');
          const pacingMs = parseInt(process.env.PACING_MS || '1800000', 10);
          await new Promise(resolve => setTimeout(resolve, pacingMs));
        }
      }

      try {
        await reporter.generateReport(results);
        logger.log('Orchestrator', 'info', 'Morning report generated successfully.');
      } catch (err) {
        logger.log('Orchestrator', 'error', `Reporter failed: ${err.message}`);
      }

      if (Date.now() - startTime >= maxRunTimeMs) {
        exitReason = 'RUN_HOURS elapsed';
        break;
      }

      logger.log('Orchestrator', 'info', 'Cycle complete. Re-scanning in 5 minutes...');
      await new Promise(resolve => setTimeout(resolve, 300000));
    }
  } catch (err) {
    exitReason = `Abrupt exit due to error: ${err.message}`;
    logger.log('Orchestrator', 'error', exitReason);
  } finally {
    logger.log('Orchestrator', 'info', `FINAL EXIT REASON: ${exitReason}`);
  }
}

main().catch(err => {
  console.error('Fatal error in night-shift:', err);
  process.exit(1);
});
