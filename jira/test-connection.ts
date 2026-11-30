
import { connectJira, disconnectJira } from './jira-client';

async function testConnection() {
    const jira = await connectJira();

    try {
        const response = await jira.get('myself');

        console.log('Status:', response.status());
        console.log('Response:', await response.text());
    } finally {
        await disconnectJira();
    }
}

testConnection();
