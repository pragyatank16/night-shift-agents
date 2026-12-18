/**
 * Scanner Agent: reads open issues for SonarQube Cloud project through SonarQube API
 * and picks safe, small ones.
 */
import fetch from 'node-fetch';

export class ScannerAgent {
  constructor(logger, config) {
    this.logger = logger;
    this.config = config;
  }

  async scanIssues() {
    this.logger.log('Scanner', 'info', 'Scanning open SonarQube issues...');
    const { org, projectKey, token } = this.config;

    if (!token) {
      this.logger.log('Scanner', 'warn', 'SONAR_TOKEN is not set in environment. Returning mock sample tech-debt issue for demonstration.');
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
      // Pick safe, small ones (e.g., Code Smells / Minor severity)
      const safeSmallIssues = issues.filter(i => i.severity === 'MINOR' || i.severity === 'INFO' || i.type === 'CODE_SMELL');
      return safeSmallIssues.length > 0 ? safeSmallIssues : issues;
    } catch (err) {
      this.logger.log('Scanner', 'error', `Error fetching SonarQube issues: ${err.message}`);
      throw err;
    }
  }
}
