
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, SuggestedAction, MainView } from '../../types';
import * as aiService from '../../services/aiService';
import Icon from '../common/Icon';

interface SchoolBotProps {
  userContext: string;
  onClose: () => void;
  onNavigate?: (view: MainView) => void;
}

const SchoolBot: React.FC<SchoolBotProps> = ({ userContext, onClose, onNavigate }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initial greeting from the bot
        const startConversation = async () => {
            setIsLoading(true);
            const response = await aiService.getBotResponse('hello', userContext);
            setMessages([{ id: '0', text: response.text, sender: 'bot', suggestedActions: response.suggestedActions }]);
            setIsLoading(false);
        };
        startConversation();
    }, [userContext]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const handleSend = async (text: string = input) => {
        if (!text.trim() || isLoading) return;

        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            text: text,
            sender: 'user',
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const botResponse = await aiService.getBotResponse(text, userContext);
        
        const botMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            text: botResponse.text,
            sender: 'bot',
            suggestedActions: botResponse.suggestedActions
        };
        
        setMessages(prev => [...prev, botMessage]);
        setIsLoading(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    const handleActionClick = (action: SuggestedAction) => {
        if (action.type === 'navigate' && onNavigate) {
            onNavigate(action.value as MainView);
            onClose(); // Close bot after navigation
        } else if (action.type === 'query') {
            handleSend(action.value);
        }
    };
    
    const MessageBubble: React.FC<{ msg: ChatMessage }> = ({ msg }) => {
        const isBot = msg.sender === 'bot';
        return (
             <div className={`flex items-start gap-3 ${isBot ? '' : 'justify-end'}`}>
                 {isBot && <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0"><Icon name="cpu" className="w-5 h-5"/></div>}
                <div className={`flex flex-col max-w-sm md:max-w-md ${isBot ? '' : 'items-end'}`}>
                    <div className={`p-3 rounded-2xl text-sm ${isBot ? 'bg-gray-700 text-gray-200 rounded-bl-none' : 'bg-purple-600 text-white rounded-br-none'}`}>
                       {msg.text}
                    </div>
                    {isBot && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                            {msg.suggestedActions.map((action, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => handleActionClick(action)}
                                    className="text-xs bg-gray-800 border border-purple-500/50 hover:bg-purple-600/20 text-purple-300 px-3 py-1.5 rounded-full transition-colors flex items-center"
                                >
                                    {action.label}
                                    {action.type === 'navigate' && <Icon name="arrow-right" className="w-3 h-3 ml-1" />}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )
    }

    return (
        <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-end z-40"
            onClick={onClose}
        >
            <div 
                className="bg-gray-800 border border-gray-700 rounded-t-2xl md:rounded-2xl shadow-2xl w-full max-w-md h-[80vh] md:h-auto md:max-h-[70vh] flex flex-col m-0 md:m-6"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-700">
                    <div className="flex items-center space-x-3">
                         <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center"><Icon name="cpu" className="w-6 h-6"/></div>
                         <div>
                            <h2 className="font-bold text-lg">SchoolBot</h2>
                            <p className="text-xs text-green-400">Online</p>
                         </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><Icon name="x" className="w-6 h-6"/></button>
                </div>
                
                {/* Chat Area */}
                <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                    {messages.map(msg => <MessageBubble key={msg.id} msg={msg} />)}
                    {isLoading && (
                         <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0"><Icon name="cpu" className="w-5 h-5"/></div>
                            <div className="p-3 rounded-2xl bg-gray-700 rounded-bl-none">
                                <div className="flex items-center space-x-1">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-700">
                    <div className="flex items-center bg-gray-700 rounded-full p-1">
                        <input 
                            type="text" 
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask me anything..."
                            className="flex-grow bg-transparent px-4 py-2 focus:outline-none text-white placeholder-gray-400"
                            disabled={isLoading}
                        />
                        <button 
                            onClick={() => handleSend()}
                            disabled={isLoading || !input.trim()}
                            className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-3 disabled:bg-gray-600"
                        >
                            <Icon name="send" className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SchoolBot;
