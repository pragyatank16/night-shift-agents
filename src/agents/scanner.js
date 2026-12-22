/**
 * Scanner Agent: reads open issues for SonarQube Cloud project through SonarQube API
 * and picks safe, small ones.
 */
import fetch from 'node-fetch';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { agent, runAgent, tool } from '@future-agi/omega-core';
import { FileMemoryStore, createMemoryRecord } from '@future-agi/omega-memory';

export class ScannerAgent {
  constructor(logger, config) {
    this.logger = logger;
    this.config = config;
    this.memoryStore = new FileMemoryStore(join(process.cwd(), 'runs', 'scanner-memory.json'));
  }

  async scanIssues() {
    this.logger.log('Scanner', 'info', 'Scanning open SonarQube issues...');
    const { org, projectKey, token, fixtureMode } = this.config;

    // Use Omega memory store to record scan session attempt
      await this.memoryStore.put(createMemoryRecord({
      scope: 'session',
      sessionId: 'night-shift-run',
      topic: 'scanner-run',
      content: `Scanning project ${projectKey} at org ${org}`,
      tags: ['scanner', 'sonarqube'],
      importance: 1
    }));


    if (fixtureMode || process.env.FIXTURE_MODE === 'true' || !token) {
      this.logger.log('Scanner', 'info', 'Fixture mode active or token missing. Loading sample issues from fixtures/issues.json.');
      try {
        const issuesPath = join(process.cwd(), 'fixtures', 'issues.json');
        if (existsSync(issuesPath)) {
          const content = readFileSync(issuesPath, 'utf8');
          const sampleIssues = JSON.parse(content);
          this.logger.log('Scanner', 'info', `Loaded ${sampleIssues.length} issues from fixture file.`);
          return sampleIssues;
        }
      } catch (err) {
        this.logger.log('Scanner', 'warn', `Failed to load fixtures/issues.json: ${err.message}. Falling back to default sample issue.`);
      }

      return [
        {
          key: 'SQ-ISSUE-SAMPLE-1',
          rule: 'javascript:S117',
          message: 'Rename this variable to match regular expression.',
          component: 'night-shift-agents:src/sample/math.js',
          severity: 'MINOR',
          type: 'CODE_SMELL',
          status: 'OPEN'
        }
      ];
    }

    try {
      const url = `https://sonarcloud.io/api/issues/search?organization=${encodeURIComponent(org)}&projectKeys=${encodeURIComponent(projectKey)}&severities=MINOR,INFO&types=CODE_SMELL,BUG&statuses=OPEN,CONFIRMED`;
      const authHeader = 'Basic ' + Buffer.from(`${token}:`).toString('base64');
      
      const response = await fetch(url, {
        headers: {
          'Authorization': authHeader,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`SonarQube API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const issues = (data.issues || []).map(issue => ({
        key: issue.key,
        rule: issue.rule,
        message: issue.message,
        component: issue.component,
        severity: issue.severity,
        type: issue.type,
        status: issue.status
      }));

      this.logger.log('Scanner', 'info', `Found ${issues.length} issues from SonarQube Cloud.`);
      const safeSmallIssues = issues.filter(i => i.severity === 'MINOR' || i.severity === 'INFO' || i.type === 'CODE_SMELL');
      return safeSmallIssues.length > 0 ? safeSmallIssues : issues;
    } catch (err) {
      this.logger.log('Scanner', 'error', `Error fetching SonarQube issues: ${err.message}`);
      throw err;
    }
  }
}
