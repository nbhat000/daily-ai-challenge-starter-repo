// Cloudflare Pages Function for OpenAI API calls
// This provides a secure backend endpoint for OpenAI requests

export interface Env {
    OPENAI_API_KEY: string;
}

export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export interface ChatRequest {
    messages: ChatMessage[];
    model?: string;
    temperature?: number;
    maxTokens?: number;
    systemPrompt?: string;
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        // Handle CORS preflight requests
        if (request.method === 'OPTIONS') {
            return new Response(null, {
                status: 200,
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'POST, OPTIONS',
                    'Access-Control-Allow-Headers': 'Content-Type',
                },
            });
        }

        // Only allow POST requests
        if (request.method !== 'POST') {
            return new Response('Method not allowed', { status: 405 });
        }

        try {
            const body: ChatRequest = await request.json();
            const {
                messages,
                model = 'gpt-3.5-turbo',
                temperature = 0.7,
                maxTokens = 1000,
                systemPrompt
            } = body;

            // Add system prompt if provided
            const allMessages = systemPrompt
                ? [{ role: 'system' as const, content: systemPrompt }, ...messages]
                : messages;

            // Call OpenAI API
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model,
                    messages: allMessages,
                    temperature,
                    max_tokens: maxTokens,
                }),
            });

            if (!response.ok) {
                throw new Error(`OpenAI API error: ${response.status}`);
            }

            const data = await response.json();
            const content = data.choices[0]?.message?.content || 'No response generated';

            return new Response(JSON.stringify({ content }), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*',
                },
            });

        } catch (error) {
            console.error('OpenAI Function Error:', error);
            return new Response(
                JSON.stringify({ error: 'Failed to generate AI response' }),
                {
                    status: 500,
                    headers: {
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*',
                    },
                }
            );
        }
    },
};
