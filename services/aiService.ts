import { delay } from '../utils/delay';

const getGreeting = () => {
    const greetings = [
        "Hello! I'm SchoolBot. How can I assist you with your school-related questions today?",
        "Hi there! SchoolBot at your service. Ask me anything about your academics, fees, or exams.",
        "Welcome! I'm your friendly SchoolBot. Feel free to ask me for your attendance, exam schedule, and more."
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
};

const getFallbackResponse = () => {
    const fallbacks = [
        "I'm sorry, I didn't quite understand that. Could you try rephrasing? You can ask about 'attendance', 'exams', or 'fees'.",
        "My apologies, I can't process that request right now. I can help with information about your fees, attendance, and upcoming exams.",
        "I'm still learning! Right now, I can answer questions about your attendance, fees, and exam schedule."
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

/**
 * Simulates calling the Gemini API to get a response from the SchoolBot.
 * It uses the provided context to answer questions in a personalized way.
 * 
 * @param prompt The user's message to the bot.
 * @param userContext A string containing relevant data about the user.
 * @returns A promise that resolves to the bot's text response.
 */
export const getBotResponse = async (prompt: string, userContext: string): Promise<string> => {
    await delay(1000 + Math.random() * 500); // Simulate API latency

    const lowerCasePrompt = prompt.toLowerCase();

    // This is a simplified simulation of how an LLM would use context.
    // A real implementation would send the prompt and context to the Gemini API.
    // For example:
    // const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // const response = await ai.models.generateContent({
    //   model: 'gemini-2.5-flash',
    //   contents: `Context: ${userContext}\n\nQuestion: ${prompt}`,
    //   config: { systemInstruction: "You are SchoolBot, a helpful AI assistant for a school management system. Answer questions based on the provided context." }
    // });
    // return response.text;

    if (lowerCasePrompt.includes('hello') || lowerCasePrompt.includes('hi')) {
        return getGreeting();
    }

    if (lowerCasePrompt.includes('attendance')) {
        const match = userContext.match(/Attendance Percentage: (\d+\.?\d*)/);
        if (match) {
            return `Based on my records, your current attendance is ${match[1]}%. Keep up the great work!`;
        }
    }

    if (lowerCasePrompt.includes('exam')) {
        const match = userContext.match(/Next Exam: (.*?) on (\d{4}-\d{2}-\d{2})/);
        if (match) {
            return `Your next exam is ${match[1]} scheduled for ${match[2]}. Make sure you're prepared!`;
        }
        return "I don't have information about your upcoming exams right now.";
    }

    if (lowerCasePrompt.includes('fee') || lowerCasePrompt.includes('due')) {
        const match = userContext.match(/Fee Due: ₹([\d,]+)/);
        if (match) {
            const due = parseInt(match[1].replace(/,/g, ''), 10);
            if (due > 0) {
                return `Yes, you have a pending fee amount of ₹${match[1]}. Please clear it at your earliest convenience.`;
            } else {
                return "Great news! You have no pending fees at the moment. All your payments are up to date.";
            }
        }
    }

    if (lowerCasePrompt.includes('thank')) {
        return "You're welcome! Is there anything else I can help you with?";
    }

    return getFallbackResponse();
};