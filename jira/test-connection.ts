
import { connectJira, disconnectJira } from './jira-client';

async function testJiraConnection() {

    const jiraRequest = await connectJira();

    try {

        const response = await jiraRequest.get('myself');

        if (!response.ok()) {
            throw new Error(`Jira connection failed: ${response.status()}`);
        }

        const user = await response.json();

        console.log('Jira connection successful!');
        console.log('Connected Jira user:', user.displayName);

    } finally {
        await disconnectJira(jiraRequest);
    }
}

testJiraConnection().catch((error) => {
    console.error('Jira connection error:', error);
    process.exit(1);
});
