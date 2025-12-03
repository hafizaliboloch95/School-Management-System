
import { delay } from '../utils/delay';
import { SuggestedAction, ProactiveSuggestion } from '../types';

const getContextAwareGreeting = (context: string) => {
    if (context.includes('Next Exam:')) {
        const examMatch = context.match(/Next Exam: (.*?) on/);
        const examName = examMatch ? examMatch[1] : 'an exam';
        return `Hello! I see you have **${examName}** coming up soon. How can I help you prepare?`;
    }
    if (context.includes('Fee Due:')) {
        return "Hi there! I noticed there's a pending fee payment. Would you like help with that?";
    }
    if (context.includes('Attendance Percentage:')) {
        const attendanceMatch = context.match(/Attendance Percentage: (\d+\.?\d*)/);
        const percentage = attendanceMatch ? parseFloat(attendanceMatch[1]) : 0;
        if (percentage < 75) {
            return "Hello. I've noticed your attendance is a bit low recently. Is everything okay?";
        }
    }

    const greetings = [
        "Hello! I'm SchoolBot. How can I assist you with your school-related questions today?",
        "Hi there! SchoolBot at your service. Ask me anything about your academics, fees, or exams.",
        "Welcome! I'm your friendly SchoolBot. Feel free to ask me for your attendance, exam schedule, and more.",
        "Greetings! I'm here to make your school experience smoother. What can I help you with?"
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
};

const getFallbackResponse = () => {
    const fallbacks = [
        "I'm sorry, I didn't quite understand that. Could you try rephrasing? You can ask about 'attendance', 'exams', 'fees', or ask for 'study tips'.",
        "My apologies, I can't process that request right now. I can help with information about your fees, attendance, upcoming exams, or general school info.",
        "I'm still learning! Right now, I can answer questions about your attendance, fees, exam schedule, and provide study tips.",
        "That's a great question, but I'm limited to specific school information. Try asking about your schedule or grades."
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

export interface BotResponse {
    text: string;
    suggestedActions?: SuggestedAction[];
}

/**
 * Simulates calling the Gemini API to get a response from the SchoolBot.
 * It uses the provided context to answer questions in a personalized way.
 * 
 * @param prompt The user's message to the bot.
 * @param userContext A string containing relevant data about the user.
 * @returns A promise that resolves to the bot's text response and optional actions.
 */
export const getBotResponse = async (prompt: string, userContext: string): Promise<BotResponse> => {
    try {
        // Simulate API latency (1-1.5 seconds)
        await delay(1000 + Math.random() * 500);

        if (!prompt || typeof prompt !== 'string') {
             return { text: getContextAwareGreeting(userContext) }; 
        }

        const lowerCasePrompt = prompt.toLowerCase();
        let text = '';
        let suggestedActions: SuggestedAction[] = [];

        // 1. Handle Greetings & Identity
        if (lowerCasePrompt.match(/\b(hello|hi|hey|greetings|morning|afternoon|evening)\b/)) {
            text = getContextAwareGreeting(userContext);
        }
        else if (lowerCasePrompt.includes('who are you') || lowerCasePrompt.includes('what are you')) {
            text = "I am SchoolBot, your intelligent virtual assistant. I'm here to help students, parents, and staff navigate the School Management System.";
        }
        else if (lowerCasePrompt.includes('how are you')) {
            text = "I'm just a bot, but I'm functioning perfectly! How can I help you with your school tasks today?";
        }


        // 2. Attendance Query
        else if (lowerCasePrompt.includes('attendance') || lowerCasePrompt.includes('present') || lowerCasePrompt.includes('absent')) {
            // Context Parsing: Extract percentage
            const match = userContext.match(/Attendance Percentage: (\d+\.?\d*)/);
            
            if (match) {
                const percentage = parseFloat(match[1]);
                let educationalTip = "";
                
                if (percentage >= 95) {
                    educationalTip = "Excellent dedication! Consistent attendance is the foundation of academic success.";
                } else if (percentage >= 75) {
                    educationalTip = "You're meeting the requirements. Keep it up!";
                } else {
                    educationalTip = "Your attendance is below the recommended threshold. Attending classes regularly ensures you don't miss critical learning concepts.";
                    suggestedActions.push({ label: "View Attendance", type: "navigate", value: "attendance" });
                }

                text = `Based on my records, your current attendance is **${match[1]}%**. ${educationalTip}`;
            } else {
                text = "I couldn't find specific attendance records in your current context, but remember that attending school regularly is vital for learning! Check the 'Attendance' dashboard for details.";
                suggestedActions.push({ label: "Check Attendance", type: "navigate", value: "attendance" });
            }
        }

        // 3. Exam/Test Query
        else if (lowerCasePrompt.match(/\b(exam|test|quiz|schedule|date|assess)\b/)) {
            // Context Parsing: Extract exam name and date
            const match = userContext.match(/Next Exam: (.*?) on (\d{4}-\d{2}-\d{2})/);
            
            if (match) {
                const examName = match[1];
                const examDate = new Date(match[2]).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
                
                if (lowerCasePrompt.includes('prepare') || lowerCasePrompt.includes('tip')) {
                     text = `For your **${examName}** exam, try these tips:\n1. Review your class notes.\n2. Practice past papers.\n3. Get a good night's sleep before the exam date (${examDate}).`;
                     suggestedActions.push({ label: "Generate Study Plan", type: "query", value: "Create a study plan for " + examName });
                } else {
                    text = `You have an upcoming exam: **${examName}** scheduled for **${examDate}**. \n\nTip: Break your revision into small chunks and take regular breaks to retain information better!`;
                    suggestedActions.push({ label: "Exam Schedule", type: "navigate", value: "exams" });
                    suggestedActions.push({ label: "How to prepare?", type: "query", value: "How to prepare for " + examName });
                }
            } else {
                text = "I don't see any immediate exams scheduled on your dashboard right now. It's a great time to review previous topics or read ahead!";
                suggestedActions.push({ label: "View Calendar", type: "navigate", value: "academics" });
            }
        }

        // 4. Fee/Finance Query
        else if (lowerCasePrompt.match(/\b(fee|dues|payment|money|cost|balance|paid)\b/)) {
            // Context Parsing: Extract fee amount
            const match = userContext.match(/Fee Due: ₹([\d,]+)/);
            
            if (match) {
                const dueStr = match[1].replace(/,/g, '');
                const due = parseInt(dueStr, 10);
                
                if (due > 0) {
                    text = `I found a pending fee amount of **₹${match[1]}**. \n\nPlease clear it at your earliest convenience to avoid late fees. You can pay securely via the 'Finance' tab in the menu.`;
                    suggestedActions.push({ label: "Pay Fees Now", type: "navigate", value: "finance" });
                } else {
                    text = "Great news! Your fee account is completely clear. No pending dues at the moment.";
                }
            } else {
                 text = "I couldn't access your fee details right now. You can check the Finance section for the most accurate and detailed statement.";
                 suggestedActions.push({ label: "Finance Dashboard", type: "navigate", value: "finance" });
            }
        }

        // 5. Study Tips & Motivation
        else if (lowerCasePrompt.match(/\b(study|tip|help me learn|motivat|tired|bored)\b/)) {
             const tips = [
                 "Try the **Pomodoro Technique**: Study for 25 minutes, then take a 5-minute break. It keeps your mind fresh!",
                 "**Active Recall** is key. Instead of just reading, try to recite what you learned without looking at the book.",
                 "Don't forget to **stay hydrated** and get enough sleep. A healthy brain learns faster.",
                 "\"The expert in anything was once a beginner.\" Keep going, you're doing great!",
                 "Try teaching what you've learned to an imaginary audience (or a rubber duck!). It highlights gaps in your understanding."
             ];
             text = tips[Math.floor(Math.random() * tips.length)];
        }

        // 6. Parent Specific Queries
        else if (userContext.includes('User Role: Parent') && (lowerCasePrompt.includes('child') || lowerCasePrompt.includes('progress') || lowerCasePrompt.includes('doing'))) {
             text = "To view detailed progress for your child, please navigate to the **'Students'** or **'Academics'** section. There you can find report cards, attendance logs, and teacher remarks.";
             suggestedActions.push({ label: "View Progress", type: "navigate", value: "students" });
        }

        // 7. Gratitude
        else if (lowerCasePrompt.includes('thank') || lowerCasePrompt.includes('thanks')) {
            text = "You're very welcome! It's my pleasure to help. Is there anything else you need?";
        }
        
        // 8. Bye
        else if (lowerCasePrompt.match(/\b(bye|goodbye|see you)\b/)) {
            text = "Goodbye! Have a wonderful day of learning. Feel free to chat again whenever you need help.";
        }

        // Default Fallback
        else {
            text = getFallbackResponse();
        }

        return { text, suggestedActions };

    } catch (error) {
        // Error Handling for Edge Cases
        console.error("SchoolBot Error:", error);
        return { text: "I'm currently experiencing a minor glitch. Please try asking your question again in a moment, or contact support if the issue persists." };
    }
};

/**
 * Analyzes user context and returns a list of proactive suggestions/alerts.
 * @param userContext The user's context string.
 * @returns A promise resolving to an array of ProactiveSuggestion.
 */
export const getProactiveSuggestions = async (userContext: string): Promise<ProactiveSuggestion[]> => {
    // Simulate processing time
    await delay(800);
    
    const suggestions: ProactiveSuggestion[] = [];

    // 1. Fee Due
    const feeMatch = userContext.match(/Fee Due: ₹([\d,]+)/);
    if (feeMatch) {
        suggestions.push({
            id: 'sugg-fee',
            type: 'warning',
            title: 'Fee Payment Due',
            message: `You have a pending fee of ₹${feeMatch[1]}. Pay now to avoid late penalties.`,
            action: { label: 'Pay Now', type: 'navigate', value: 'finance' },
            priority: 'high'
        });
    }

    // 2. Low Attendance
    const attendanceMatch = userContext.match(/Attendance Percentage: (\d+\.?\d*)/);
    if (attendanceMatch) {
        const percentage = parseFloat(attendanceMatch[1]);
        if (percentage < 75) {
            suggestions.push({
                id: 'sugg-att',
                type: 'warning',
                title: 'Attendance Alert',
                message: `Your attendance is at ${percentage}%. Catch up on missed classes.`,
                action: { label: 'View Attendance', type: 'navigate', value: 'attendance' },
                priority: 'high'
            });
        } else if (percentage < 85) {
            suggestions.push({
                id: 'sugg-att-med',
                type: 'tip',
                title: 'Attendance Tracking',
                message: `Attendance is at ${percentage}%. Keep attending regularly to stay above target.`,
                priority: 'medium'
            });
        }
    }

    // 3. Upcoming Exam
    const examMatch = userContext.match(/Next Exam: (.*?) on (\d{4}-\d{2}-\d{2})/);
    if (examMatch) {
        suggestions.push({
            id: 'sugg-exam',
            type: 'reminder',
            title: 'Upcoming Exam',
            message: `${examMatch[1]} exam is scheduled for ${examMatch[2]}.`,
            action: { label: 'View Schedule', type: 'navigate', value: 'exams' },
            priority: 'medium'
        });
        
        // Add study plan suggestion
        suggestions.push({
             id: 'sugg-study',
             type: 'insight',
             title: 'Exam Preparation',
             message: 'Would you like a personalized study plan for your upcoming exam?',
             action: { label: 'Generate Plan', type: 'query', value: `Create a study plan for ${examMatch[1]}` },
             priority: 'low'
        });
    }

    return suggestions;
};
