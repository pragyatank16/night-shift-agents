/**
 * Fixer Agent: hands each chosen issue to Tirion by running `tirion --prompt` as a command,
 * then runs the tests and checks the result.
 */
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

export class FixerAgent {
  constructor(logger) {
    this.logger = logger;
  }

  async fixIssue(issue) {
    this.logger.log('Fixer', 'info', `Starting fix for issue ${issue.key}: ${issue.message} (${issue.component})`);

    const prompt = `Please fix the following SonarQube issue in our repository:\nIssue Key: ${issue.key}\nRule: ${issue.rule}\nMessage: ${issue.message}\nComponent: ${issue.component}\n\nPlease inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.`;

    try {
      this.logger.log('Fixer', 'info', `Invoking Tirion via CLI for issue ${issue.key}...`);
      const tirionBin = process.env.TIRION_BIN;
      if (!tirionBin) {
        throw new Error('TIRION_BIN environment variable is not set.');
      }
      if (!existsSync(tirionBin)) {
        throw new Error(`Tirion binary does not exist at specified path: ${tirionBin}`);
      }

      const promptEscaped = prompt.replace(/"/g, '\\"');
      const cmd = `"${tirionBin}" --prompt "${promptEscaped}"`;
      
      let attempts = 0;
      let maxAttempts = 3;
      let success = false;
      let output = '';

      while (attempts < maxAttempts && !success) {
        attempts++;
        try {
          output = execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 120000 });
          success = true;
          this.logger.log('Fixer', 'info', `Tirion completed successfully for issue ${issue.key}`, { attempt: attempts });
        } catch (err) {
          this.logger.log('Fixer', 'warn', `Tirion execution failed (attempt ${attempts}/${maxAttempts}): ${err.message}`);
          if (attempts >= maxAttempts) {
            throw err;
          }
          // Backoff delay before retry
          await new Promise(resolve => setTimeout(resolve, 5000 * attempts));
        }
      }

      // Run tests to check result
      this.logger.log('Fixer', 'info', 'Running test suite to verify changes...');
      const testResult = execSync('npm test', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      this.logger.log('Fixer', 'info', 'Tests passed successfully after fix.', { testOutput: testResult.slice(0, 500) });

      return { success: true, issueKey: issue.key, output, testResult };
    } catch (err) {
      this.logger.log('Fixer', 'error', `Failed to fix issue ${issue.key}: ${err.message}`, { stderr: err.stderr });
      return { success: false, issueKey: issue.key, error: err.message };
    }
  }
}
