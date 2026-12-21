/**
 * Fixer Agent: hands each chosen issue to Tirion by running `tirion --prompt` as a command,
 * then runs the tests and checks the result.
 */
import { execSync, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import * as omegaCore from '@future-agi/omega-core';
import * as omegaSdk from '@future-agi/omega-sdk';
import * as omegaMemory from '@future-agi/omega-memory';

export class FixerAgent {
  constructor(logger) {
    this.logger = logger;
    this.omegaCore = omegaCore;
    this.omegaSdk = omegaSdk;
    this.omegaMemory = omegaMemory;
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

      const promptArg = prompt;
      
      let attempts = 0;
      let maxAttempts = 3;
      let success = false;
      let output = '';

      const ALLOWED_ENV_NAMES = [
        'SystemRoot',
        'USERPROFILE',
        'APPDATA',
        'LOCALAPPDATA',
        'HOMEDRIVE',
        'HOMEPATH',
        'NODE_ENV',
        'TEMP',
        'TMP'
      ];
      const safeEnv = {};
      ALLOWED_ENV_NAMES.forEach(name => {
        if (process.env[name] !== undefined) {
          safeEnv[name] = process.env[name];
        }
      });

      while (attempts < maxAttempts && !success) {
        attempts++;
        try {
          output = execFileSync(tirionBin, ['--prompt', promptArg], {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'pipe'],
            timeout: 120000,
            shell: false,
            env: safeEnv
          });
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

      // Run tests to check result using execFileSync with process.execPath and shell: false
      this.logger.log('Fixer', 'info', 'Running test suite to verify changes...');
      const testResult = execFileSync(process.execPath, ['--test', 'src/**/*.test.js'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
        shell: false,
        env: safeEnv
      });
      this.logger.log('Fixer', 'info', 'Tests passed successfully after fix.', { testOutput: testResult.slice(0, 500) });

      return { success: true, issueKey: issue.key, output, testResult };
    } catch (err) {
      this.logger.log('Fixer', 'error', `Failed to fix issue ${issue.key}: ${err.message}`, { stderr: err.stderr });
      return { success: false, issueKey: issue.key, error: err.message };
    }
  }
}
