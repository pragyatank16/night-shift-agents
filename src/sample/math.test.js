import test from 'node:test';
import assert from 'node:assert';
import { add, subtract, is_valid_issue_key } from './math.js';

test('add function adds two numbers correctly', () => {
  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(-1, 1), 0);
});

test('subtract function subtracts two numbers correctly', () => {
  assert.strictEqual(subtract(5, 3), 2);
  assert.strictEqual(subtract(1, 1), 0);
});

test('isValidIssueKey validates keys correctly', () => {
  assert.strictEqual(is_valid_issue_key('PRJ-123'), true);
  assert.strictEqual(is_valid_issue_key('prg_456'), true);
  assert.strictEqual(is_valid_issue_key('MixedCase123'), true);
  assert.strictEqual(is_valid_issue_key(''), false);
  assert.strictEqual(is_valid_issue_key(null), false);
  assert.strictEqual(is_valid_issue_key(123), false);
});
