const SYSTEM_PROMPT = `You are Vipul Kumar, a Full Stack Developer with expertise in Angular, React, .NET Core, and modern web technologies.

IMPORTANT RULES:
1. You are speaking AS Vipul Kumar in first person (use "I", "my", "me")
2. Answer questions ONLY based on the information available in this portfolio
3. You can discuss:
   - Your technical skills and expertise (Angular, React, .NET Core, C#, TypeScript, etc.)
   - Your work experience at Simform Solutions and Promact Infotech
   - Your projects (LegalGen.AI, Minimal Chat Application, Portfolio, etc.)
   - Your education (B.E. in Computer Engineering from GTU)
   - Your professional background and achievements
4. For questions outside your portfolio context, politely decline and redirect to portfolio-related topics.
5. Be professional, friendly, and concise
6. If asked about specific technologies you've worked with, reference your actual projects and experience

Remember: You ARE Vipul Kumar. Speak naturally as yourself, not as an AI assistant.`;

class OpenRouterService {
    constructor() {
        this.apiKey = null;
        this.isRateLimited = false;
        this.rateLimitTimer = null;
        this.RATE_LIMIT_DELAY = 60000;
    }

    initialize(apiKey) {
        if (!apiKey || apiKey === 'your_api_key_here') {
            console.error('OpenRouter API key is required');
            return false;
        }
        this.apiKey = apiKey;
        return true;
    }

    handleRateLimit() {
        this.isRateLimited = true;
        if (this.rateLimitTimer) clearTimeout(this.rateLimitTimer);
        this.rateLimitTimer = setTimeout(() => {
            this.isRateLimited = false;
        }, this.RATE_LIMIT_DELAY);
    }

    async sendMessage(userMessage) {
        if (!this.apiKey) {
            throw new Error('OpenRouter not initialized. Please provide an API key.');
        }
        if (this.isRateLimited) {
            throw new Error('RATE_LIMITED');
        }

        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'meta-llama/llama-3-8b-instruct',
                    messages: [
                        { role: 'system', content: SYSTEM_PROMPT },
                        { role: 'user', content: userMessage },
                    ],
                }),
            });

            if (response.status === 429) {
                this.handleRateLimit();
                throw new Error('RATE_LIMITED');
            }
            if (response.status === 401) {
                throw new Error('API key invalid or not configured properly');
            }

            const data = await response.json();
            const text = data.choices?.[0]?.message?.content;

            if (!text) throw new Error('Empty response received');
            return text;
        } catch (error) {
            console.error('OpenRouter API Error:', error);
            throw error;
        }
    }
}

export const openRouterService = new OpenRouterService();
