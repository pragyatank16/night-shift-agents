/**
 * Reporter Agent: writes a morning report (markdown file in reports/)
 * listing what was fixed, what failed, and what needs a human.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { agent, runAgent, tool } from '@future-agi/omega-core';
import { FileMemoryStore, createMemoryRecord } from '@future-agi/omega-memory';

export class ReporterAgent {
  constructor(logger) {
    this.logger = logger;
    this.reportsDir = join(process.cwd(), 'reports');
    mkdirSync(this.reportsDir, { recursive: true });
    this.memoryStore = new FileMemoryStore(join(process.cwd(), 'runs', 'reporter-memory.json'));
  }

  async generateReport(results) {
    this.logger.log('Reporter', 'info', 'Generating morning report...');
    const dateStr = new Date().toISOString().split('T')[0];
    const reportPath = join(this.reportsDir, `morning-report-${dateStr}.md`);

      await this.memoryStore.put(createMemoryRecord({
      scope: 'session',
      sessionId: 'night-shift-run',
      topic: 'morning-report',
      content: `Generating morning report for ${results.length} issues`,
      tags: ['reporter', 'summary'],
      importance: 1
    }));


    const fixed = results.filter(r => r.success);
    const failed = results.filter(r => !r.success);

    const markdown = `# Tech-Debt Night Crew Morning Report (${dateStr})

## Summary
- **Total Issues Processed:** ${results.length}
- **Successfully Fixed:** ${fixed.length}
- **Failed / Needs Human:** ${failed.length}

## Fixed Issues
${fixed.length === 0 ? '_No issues fixed in this run._' : fixed.map(f => `- **${f.issueKey}**: Fixed successfully and verified by test suite (${f.attempts || 1} attempts, ${f.elapsed || 0}ms).`).join('\n')}

## Failed Issues (Needs Human Attention)
${failed.length === 0 ? '_No failed issues._' : failed.map(f => `- **${f.issueKey}**: Failed with error: \`${f.error}\` (${f.attempts || 2} attempts, ${f.elapsed || 0}ms). Requires human review.`).join('\n')}

---
_Generated automatically by the Omega tech-debt night crew._
`;

    writeFileSync(reportPath, markdown, 'utf8');
    this.logger.log('Reporter', 'info', `Morning report written successfully to ${reportPath}`);
    return reportPath;
  }
}
