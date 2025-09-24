// Client-side API utility for OpenAI calls through Cloudflare Pages Functions
// This provides a secure way to call OpenAI without exposing API keys

export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

export interface ChatOptions {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    systemPrompt?: string;
}

/**
 * Send a chat completion request through Cloudflare Pages Function
 * @param messages Array of chat messages
 * @param options Optional configuration
 * @returns Promise with OpenAI response
 */
export async function chatCompletion(
    messages: ChatMessage[],
    options: ChatOptions = {}
): Promise<string> {
    try {
        const response = await fetch('/api/openai', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                messages,
                ...options,
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return data.content || 'No response generated';
    } catch (error) {
        console.error('OpenAI API Error:', error);
        throw new Error('Failed to generate AI response');
    }
}

/**
 * Simple text completion for quick prompts
 * @param prompt The text prompt
 * @param options Optional configuration
 * @returns Promise with OpenAI response
 */
export async function textCompletion(
    prompt: string,
    options: ChatOptions = {}
): Promise<string> {
    return chatCompletion([{ role: 'user', content: prompt }], options);
}

/**
 * Generate AI content with a specific system role
 * @param userPrompt The user's prompt
 * @param systemRole The role/context for the AI
 * @param options Optional configuration
 * @returns Promise with OpenAI response
 */
export async function generateWithRole(
    userPrompt: string,
    systemRole: string,
    options: ChatOptions = {}
): Promise<string> {
    return chatCompletion(
        [{ role: 'user', content: userPrompt }],
        { ...options, systemPrompt: systemRole }
    );
}

/**
 * Hook for React components to easily use OpenAI
 * @param options Default options for all calls
 * @returns Object with chat functions
 */
export function useOpenAI(options: ChatOptions = {}) {
    return {
        chat: (messages: ChatMessage[], callOptions?: ChatOptions) =>
            chatCompletion(messages, { ...options, ...callOptions }),
        text: (prompt: string, callOptions?: ChatOptions) =>
            textCompletion(prompt, { ...options, ...callOptions }),
        generateWithRole: (userPrompt: string, systemRole: string, callOptions?: ChatOptions) =>
            generateWithRole(userPrompt, systemRole, { ...options, ...callOptions }),
    };
}
