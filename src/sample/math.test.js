import test from 'node:test';
import assert from 'node:assert';
import { add, subtract, isValidIssueKey } from './math.js';

test('add function adds two numbers correctly', () => {
  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(-1, 1), 0);
});

test('subtract function subtracts two numbers correctly', () => {
  assert.strictEqual(subtract(5, 3), 2);
  assert.strictEqual(subtract(1, 1), 0);
});

test('isValidIssueKey validates keys correctly', () => {
  assert.strictEqual(isValidIssueKey('PRJ-123'), true);
  assert.strictEqual(isValidIssueKey('prg_456'), true);
  assert.strictEqual(isValidIssueKey('MixedCase123'), true);
  assert.strictEqual(isValidIssueKey(''), false);
  assert.strictEqual(isValidIssueKey(null), false);
  assert.strictEqual(isValidIssueKey(123), false);
});
