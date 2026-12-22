import test from 'node:test';
import assert from 'node:assert';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

test('resume skip logic and state persistence', () => {
  const runsDir = join(process.cwd(), 'runs');
  mkdirSync(runsDir, { recursive: true });
  const statePath = join(runsDir, 'night-shift-state.json');

  // Initial state with 2 completed issues and 1 in progress
  const initialState = {
    completedIssues: ['SQ-FIX-001', 'SQ-FIX-002'],
    inProgressKey: 'SQ-FIX-003',
    attemptCounts: { 'SQ-FIX-001': 1, 'SQ-FIX-002': 1 },
    results: {
      'SQ-FIX-001': { success: true, issueKey: 'SQ-FIX-001', status: 'fixed' },
      'SQ-FIX-002': { success: true, issueKey: 'SQ-FIX-002', status: 'already-fixed, no change' }
    }
  };

  const tempPath = `${statePath}.tmp`;
  writeFileSync(tempPath, JSON.stringify(initialState, null, 2), 'utf8');
  writeFileSync(statePath, readFileSync(tempPath, 'utf8'), 'utf8');

  // Verify loading state and filtering issues
  const state = JSON.parse(readFileSync(statePath, 'utf8'));
  const completedSet = new Set(state.completedIssues || []);

  const allIssues = [
    { key: 'SQ-FIX-001' },
    { key: 'SQ-FIX-002' },
    { key: 'SQ-FIX-003' },
    { key: 'SQ-FIX-004' }
  ];

  let skippedCount = 0;
  let filteredIssues = [];
  let inProgressIssue = null;

  for (const issue of allIssues) {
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

  assert.strictEqual(skippedCount, 2);
  assert.strictEqual(filteredIssues.length, 2);
  assert.strictEqual(filteredIssues[0].key, 'SQ-FIX-003'); // Retry in progress first
  assert.strictEqual(filteredIssues[1].key, 'SQ-FIX-004');

  // Clean up state
  try {
    rmSync(statePath, { force: true });
    rmSync(tempPath, { force: true });
  } catch {}
});
