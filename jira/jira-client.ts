
import { request, type APIRequestContext } from '@playwright/test';
import 'dotenv/config';

export async function connectJira(): Promise<APIRequestContext> {

    const email = process.env.JIRA_EMAIL;
    const token = process.env.JIRA_API_TOKEN;
    const baseURL = process.env.JIRA_BASE_URL;

    if (!email || !token || !baseURL) {
        throw new Error('Jira environment variables are missing');
    }

    const auth = Buffer.from(`${email}:${token}`).toString('base64');

    const jiraRequest = await request.newContext({
        baseURL: `${baseURL.replace(/\/+$/, '')}/rest/api/3/`,
        extraHTTPHeaders: {
            Authorization: `Basic ${auth}`,
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-Atlassian-Token': 'no-check',
            'User-Agent': 'Playwright-Jira-Automation/1.0'
        }
    });

    return jiraRequest;
}

export async function disconnectJira(
    jiraRequest: APIRequestContext
): Promise<void> {

    await jiraRequest.dispose();
}
