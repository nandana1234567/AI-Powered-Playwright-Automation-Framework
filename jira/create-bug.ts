
import { connectJira, disconnectJira } from './jira-client';

export async function createJiraBug(
    summary: string,
    testName: string,
    errorMessage: string
): Promise<string> {

    const jiraRequest = await connectJira();

    try {

        const response = await jiraRequest.post('issue', {
            data: {
                fields: {
                    project: {
                        key: process.env.JIRA_PROJECT_KEY
                    },
                    summary: summary,
                    issuetype: {
                        name: 'Bug'
                    },
                    description: {
                        type: 'doc',
                        version: 1,
                        content: [
                            {
                                type: 'paragraph',
                                content: [
                                    {
                                        type: 'text',
                                        text: `Test Case: ${testName}`
                                    }
                                ]
                            },
                            {
                                type: 'paragraph',
                                content: [
                                    {
                                        type: 'text',
                                        text: `Error Details: ${errorMessage}`
                                    }
                                ]
                            }
                        ]
                    },
                    labels: ['Playwright-Automation']
                }
            }
        });

        if (!response.ok()) {
            throw new Error(
                `Jira bug creation failed: ${response.status()} ${await response.text()}`
            );
        }

        const result = await response.json();

        return result.key;

    } finally {
        await disconnectJira(jiraRequest);
    }
}
