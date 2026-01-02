const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export async function sendMessage(messages: Message[]) {
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": "gpt-4o-mini",
                "messages": messages,
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('OpenAI Error Data:', errorData);
            throw new Error(errorData.error?.message || 'Failed to fetch from OpenAI');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Error in sendMessage:', error);
        throw error;
    }
}

