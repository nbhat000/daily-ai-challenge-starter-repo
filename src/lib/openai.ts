import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true // Only for development - use backend in production
});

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
 * Send a chat completion request to OpenAI
 * @param messages Array of chat messages
 * @param options Optional configuration
 * @returns Promise with OpenAI response
 */
export async function chatCompletion(
    messages: ChatMessage[],
    options: ChatOptions = {}
): Promise<string> {
    try {
        const {
            model = import.meta.env.VITE_OPENAI_DEFAULT_MODEL || 'gpt-3.5-turbo',
            temperature = 0.7,
            maxTokens = 1000,
            systemPrompt
        } = options;

        // Add system prompt if provided
        const allMessages = systemPrompt
            ? [{ role: 'system' as const, content: systemPrompt }, ...messages]
            : messages;

        const response = await openai.chat.completions.create({
            model,
            messages: allMessages,
            temperature,
            max_tokens: maxTokens,
        });

        return response.choices[0]?.message?.content || 'No response generated';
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
