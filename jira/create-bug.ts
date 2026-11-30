
import { connectJira, disconnectJira } from './jira-client';

export async function createJiraBug(
    summary: string,
    testName: string,
    errorMessage: string
): Promise<string> {

    const jira = await connectJira();

    try {

        const response = await jira.post('issue', {
            data: {
                fields: {
                    project: {
                        key: process.env.JIRA_PROJECT_KEY || 'PWA'
                    },
                    summary: summary,
                    description: {
                        type: 'doc',
                        version: 1,
                        content: [
                            {
                                type: 'paragraph',
                                content: [
                                    {
                                        type: 'text',
                                        text: `Failed Test: ${testName}`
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
                    issuetype: {
                        name: 'Bug'
                    },
                    labels: [
                        'playwright-automation',
                        'automated-test'
                    ]
                }
            }
        });

        if (!response.ok()) {
            throw new Error(
                `Jira issue creation failed: ${response.status()} - ${await response.text()}`
            );
        }

        const result = await response.json();

        console.log('Jira Bug Created:', result.key);

        return result.key;

    } finally {
        await disconnectJira();
    }
}
