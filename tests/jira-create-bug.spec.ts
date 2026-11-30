
import { test, expect } from '@playwright/test';
import { createJiraBug } from '../jira/create-bug';

test('Create a bug in Jira', async () => {

    test.skip(
        process.env.CI === 'true',
        'Jira API test requires local Jira credentials'
    );

    const issueKey = await createJiraBug(
        'Playwright automation practice bug',
        'TC_LOGIN_002',
        'Sample error for Jira integration testing'
    );

    expect(issueKey).toMatch(/^PWA-/);

    console.log('Created Jira issue:', issueKey);
});
