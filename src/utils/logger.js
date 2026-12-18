/**
 * Logger utility: records timestamped steps and events to the runs/ folder.
 */
import { appendFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

export class RunLogger {
  constructor(runId = new Date().toISOString().replace(/[:.]/g, '-')) {
    this.runId = runId;
    this.runsDir = join(process.cwd(), 'runs');
    mkdirSync(this.runsDir, { recursive: true });
    this.logFile = join(this.runsDir, `${this.runId}.log`);
  }

  log(agentName, level, message, data = {}) {
    const timestamp = new Date().toISOString();
    const entry = {
      timestamp,
      runId: this.runId,
      agent: agentName,
      level,
      message,
      data
    };
    const line = JSON.stringify(entry) + '\n';
    try {
      appendFileSync(this.logFile, line, 'utf8');
    } catch (err) {
      console.error('Failed to write run log:', err);
    }
    console.log(`[${timestamp}] [${agentName}] [${level.toUpperCase()}] ${message}`, Object.keys(data).length ? data : '');
  }
}
