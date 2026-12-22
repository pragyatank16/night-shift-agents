/**
 * Sample module with functions and a corresponding test suite,
 * providing real code for SonarQube analysis and testing.
 */
export function add(a, b) {
  const result = a + b;
  return result;
}
export function subtract(a, b) {
  const result = a - b;
  return result;
}
export function isValidIssueKey(key) {
  if (!key || typeof key !== 'string') {
    return false;
  }
  return /^[a-z0-9_-]+$/i.test(key);
}


