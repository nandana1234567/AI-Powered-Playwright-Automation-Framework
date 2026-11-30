
import type {
    Reporter,
    TestCase,
    TestResult
} from '@playwright/test/reporter';

import { createJiraBug } from '../jira/create-bug';

class JiraReporter implements Reporter {

    async onTestEnd(test: TestCase, result: TestResult) {

        if (process.env.CI === 'true') {
            return;
        }

        if (result.status === 'failed') {

            const testName = test.titlePath().join(' > ');
            const errorMessage = result.error?.message || 'Unknown error';

            try {
                const issueKey = await createJiraBug(
                    `Playwright Test Failed: ${test.title}`,
                    testName,
                    errorMessage
                );

                console.log(`Jira Bug Created: ${issueKey}`);

            } catch (error) {
                console.error('Failed to create Jira bug:', error);
            }
        }
    }
}

export default JiraReporter;
