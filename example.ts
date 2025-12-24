import { createMCPClient, type MCPClient } from '@ai-sdk/mcp';
import { openai } from '@ai-sdk/openai';
import { generateText, stepCountIs } from 'ai';

let laravelMcp: MCPClient | undefined;

try {
    laravelMcp = await createMCPClient({
        transport: {
            type: 'http',
            url: 'http://localhost:8000/mcp/weather',
        },
    });

    const laravelTools = await laravelMcp.tools();
    console.log({ laravelTools });

    const response = await generateText({
        model: openai('gpt-4o-mini'),
        tools: laravelTools,
        stopWhen: stepCountIs(5),
        messages: [
            {
                role: 'user',
                content: [
                    {
                        type: 'text',
                        text: 'Fetch the current weather in New York',
                    },
                ],
            },
        ],
    });
    console.log(response.text);
} catch (error) {
    console.error(error);
} finally {
    await laravelMcp?.close();
}
