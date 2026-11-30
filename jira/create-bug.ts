
import { connectJira, disconnectJira } from './jira-client';

export async function createJiraBug(
    summary: string,
    testName: string,
    errorMessage: string
): Promise<string> {

    const jira = await connectJira();

    const response = await jira.post('issue', {
    headers: {
        'X-Atlassian-Token': 'no-check'
    },
    data: {
        fields: {
            project: {
                key: process.env.JIRA_PROJECT_KEY
            },
            summary: 'Playwright Jira connection test',
            issuetype: {
                name: 'Bug'
            }
        }
    }
});

console.log('Status:', response.status());
console.log('URL:', response.url());
console.log('Content-Type:', response.headers()['content-type']);
console.log('Response:', (await response.text()).substring(0, 1000));

    try {
        const response = await jira.post('issue', {
            headers: {
                'X-Atlassian-Token': 'no-check'
            },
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
                    labels: ['playwright', 'automation']
                }
            }
        });

        const responseText = await response.text();

        if (!response.ok()) {
            throw new Error(
                `Jira API failed. Status: ${response.status()}. Response: ${responseText}`
            );
        }

        const result = JSON.parse(responseText);

        console.log('Jira bug created:', result.key);

        return result.key;

    } finally {
        await disconnectJira();
    }
}
