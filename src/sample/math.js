/**
 * Sample module with functions and a corresponding test suite,
 * providing real code for SonarQube analysis and testing.
 */

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function isValidIssueKey(key) {
  if (!key || typeof key !== 'string') return false;
  return /^[A-Z0-9_-]+$|^[a-z0-9_]+$/.test(key);
}
