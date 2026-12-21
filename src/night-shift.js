/**
 * Night Shift Agents Orchestrator
 * Runs Scanner, Fixer, and Reporter with 3-minute pacing between tasks,
 * logging to runs/ and generating reports in reports/.
 * Stops cleanly on quota errors.
 */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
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

  let issues = [];
  try {
    issues = await scanner.scanIssues();
  } catch (err) {
    logger.log('Orchestrator', 'error', `Scanner failed: ${err.message}`);
    if (err.message.includes('quota') || err.message.includes('rate limit') || err.message.includes('429')) {
      logger.log('Orchestrator', 'error', 'Quota error detected. Stopping cleanly.');
      process.exit(0);
    }
    process.exit(1);
  }

  logger.log('Orchestrator', 'info', `Found ${issues.length} issues to process.`);

  const results = [];
  const MAX_ISSUES = parseInt(process.env.MAX_ISSUES || '5', 10);
  const issuesToProcess = issues.slice(0, MAX_ISSUES);

  for (let i = 0; i < issuesToProcess.length; i++) {
    const issue = issuesToProcess[i];
    logger.log('Orchestrator', 'info', `Processing issue ${i + 1}/${issuesToProcess.length}: ${issue.key}`);

    try {
      const result = await fixer.fixIssue(issue);
      results.push(result);
    } catch (err) {
      logger.log('Orchestrator', 'error', `Fixer failed on ${issue.key}: ${err.message}`);
      if (err.message.includes('quota') || err.message.includes('rate limit') || err.message.includes('429')) {
        logger.log('Orchestrator', 'error', 'Quota error detected during fix. Stopping cleanly.');
        break;
      }
      results.push({ success: false, issueKey: issue.key, error: err.message });
    }

    // Pacing: at most one task every 3 minutes (180000ms), except after the last item
    if (i < issuesToProcess.length - 1) {
      logger.log('Orchestrator', 'info', 'Pacing: waiting 3 minutes before next task...');
      // In dry-run or test environments, allow shortening via PACING_MS env var
      const pacingMs = parseInt(process.env.PACING_MS || '180000', 10);
      await new Promise(resolve => setTimeout(resolve, pacingMs));
    }
  }

  try {
    const reportPath = reporter.generateReport(results);
    logger.log('Orchestrator', 'info', `Morning report generated at ${reportPath}`);
  } catch (err) {
    logger.log('Orchestrator', 'error', `Reporter failed: ${err.message}`);
  }

  logger.log('Orchestrator', 'info', 'Night Shift run complete.');
}

main().catch(err => {
  console.error('Fatal error in night-shift:', err);
  process.exit(1);
});
