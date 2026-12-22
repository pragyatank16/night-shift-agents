/**
 * Fixer Agent: hands each chosen issue to Tirion by running `tirion --prompt` as a command,
 * then runs the tests and checks the result.
 */
import { execSync, execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { agent, runAgent, tool } from '@future-agi/omega-core';
import { FileMemoryStore, createMemoryRecord } from '@future-agi/omega-memory';

export class FixerAgent {
  constructor(logger) {
    this.logger = logger;
    this.memoryStore = new FileMemoryStore(join(process.cwd(), 'runs', 'fixer-memory.json'));
  }

  async fixIssue(issue) {
    this.logger.log('Fixer', 'info', `Starting fix for issue ${issue.key}: ${issue.message} (${issue.component})`);

    const testCommand = `${process.execPath} --test src/**/*.test.js`;
    const prompt = `Please fix the following SonarQube issue in our repository:\nIssue Key: ${issue.key}\nRule: ${issue.rule}\nMessage: ${issue.message}\nComponent: ${issue.component}\n\nTo run the tests do NOT use npm or bare node. Run this exact command: ${testCommand}\n\nPlease inspect the code, apply the necessary fix directly, and ensure no regressions are introduced.`;

    // Record fix attempt in Omega memory store
      await this.memoryStore.put(createMemoryRecord({
      scope: 'session',
      sessionId: 'night-shift-run',
      topic: 'fixer-attempt',
      content: `Attempting fix for issue ${issue.key} using Omega state`,
      tags: ['fixer', 'sonarqube'],
      importance: 1
    }));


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
      let maxAttempts = 2; // Quota-aware pacing: at most 2 attempts per issue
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

      const startTime = Date.now();

      while (attempts < maxAttempts && !success) {
        attempts++;
        try {
          output = execFileSync(tirionBin, ['--prompt', promptArg], {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'pipe'],
            timeout: 600000, // Raised to 10 minutes (600,000 ms)
            shell: false,
            env: safeEnv
          });

          // Check if tirion output indicates incompleteness or failure
          if (output.includes('incomplete') || output.includes('rate limited') || output.includes('quota')) {
            throw new Error('Tirion returned incomplete or quota-limited result.');
          }

          success = true;
          this.logger.log('Fixer', 'info', `Tirion completed successfully for issue ${issue.key}`, { attempt: attempts });
        } catch (err) {
          const errMsg = (err.message || '') + ' ' + (err.stderr || '');
          const isNetworkError = /ENOTFOUND|EAI_AGAIN|ETIMEDOUT|dns error|Couldn't reach the provider|connection lost/i.test(errMsg);

          if (isNetworkError) {
            this.logger.log('Fixer', 'warn', `network down, waiting 5 minutes before retrying issue ${issue.key}...`);
            attempts--; // do not count network error as a failed attempt
            await new Promise(resolve => setTimeout(resolve, 300000)); // wait 5 minutes
            continue;
          }

          // Timeout or failure counts as a failed attempt, not success
          this.logger.log('Fixer', 'warn', `Tirion execution failed/timed out (attempt ${attempts}/${maxAttempts}): ${err.message}`);
          if (attempts >= maxAttempts) {
            const elapsed = Date.now() - startTime;
            return { success: false, issueKey: issue.key, error: `Failed after ${attempts} attempts: ${err.message}`, attempts, elapsed };
          }
          await new Promise(resolve => setTimeout(resolve, 5000 * attempts));
        }
      }

      // Extract target file path from component or issue
      let filePath = null;
      if (issue.component) {
        // e.g. "night-shift-agents:src/sample/math.js" or "src/sample/math.js"
        const parts = issue.component.split(':');
        filePath = parts[parts.length - 1];
      }
      if (!filePath || !existsSync(filePath)) {
        // fallback to search or default sample/math.js
        filePath = 'src/sample/math.js';
      }

      const getFileHash = (p) => {
        if (!existsSync(p)) return '';
        const content = readFileSync(p);
        return createHash('sha256').update(content).digest('hex');
      };

      const initialHash = getFileHash(filePath);

      // Run tests to check result using execFileSync with process.execPath and shell: false
      this.logger.log('Fixer', 'info', 'Running test suite to verify changes...');
      const testResult = execFileSync(process.execPath, ['--test', 'src/**/*.test.js'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
        shell: false,
        env: safeEnv
      });

      const finalHash = getFileHash(filePath);
      const elapsed = Date.now() - startTime;

      if (initialHash === finalHash) {
        this.logger.log('Fixer', 'info', `Issue ${issue.key}: tests pass but file ${filePath} did not change.`);
        return { success: true, issueKey: issue.key, output, testResult, attempts, elapsed, status: 'already-fixed, no change' };
      }

      this.logger.log('Fixer', 'info', `Issue ${issue.key} fixed and verified in ${elapsed}ms after ${attempts} attempts.`, { testOutput: testResult.slice(0, 500) });

      return { success: true, issueKey: issue.key, output, testResult, attempts, elapsed, status: 'fixed' };
    } catch (err) {
      const elapsed = 0;
      this.logger.log('Fixer', 'error', `Failed to fix issue ${issue.key}: ${err.message}`, { stderr: err.stderr });
      return { success: false, issueKey: issue.key, error: err.message, attempts: 2, elapsed };
    }
  }
}
