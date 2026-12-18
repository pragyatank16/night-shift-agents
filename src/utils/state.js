/**
 * Persistence utility: saves state to disk so restarted processes resume from last saved step.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export class StateStore {
  constructor(stateFileName = 'state.json') {
    this.runsDir = join(process.cwd(), 'runs');
    mkdirSync(this.runsDir, { recursive: true });
    this.statePath = join(this.runsDir, stateFileName);
  }

  load() {
    if (!existsSync(this.statePath)) {
      return { step: 'init', completedIssues: [], failedIssues: [], lastRunTime: null };
    }
    try {
      return JSON.parse(readFileSync(this.statePath, 'utf8'));
    } catch (err) {
      console.error('Failed to load state store, returning default:', err);
      return { step: 'init', completedIssues: [], failedIssues: [], lastRunTime: null };
    }
  }

  save(state) {
    const updated = { ...state, lastRunTime: new Date().toISOString() };
    const tempPath = `${this.statePath}.tmp`;
    writeFileSync(tempPath, JSON.stringify(updated, null, 2), 'utf8');
    writeFileSync(this.statePath, readFileSync(tempPath, 'utf8'), 'utf8');
  }
}
