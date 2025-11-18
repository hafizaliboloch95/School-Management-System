import React, { useState, useEffect, useRef } from 'react';
import * as communicationService from '../../services/communicationService';
import { Conversation, Message, MessageType } from '../../types';
import Icon from '../common/Icon';

const MessagingClient: React.FC = () => {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoadingConvos, setIsLoadingConvos] = useState(true);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [isChatViewOpen, setIsChatViewOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchConversations = async () => {
            const data = await communicationService.getConversations();
            setConversations(data);
            if (data.length > 0 && window.innerWidth >= 768) { // Select first convo only on desktop
                setActiveConversationId(data[0].id);
            }
            setIsLoadingConvos(false);
        };
        fetchConversations();
    }, []);

    useEffect(() => {
        if (!activeConversationId) return;
        const fetchMessages = async () => {
            setIsLoadingMessages(true);
            const data = await communicationService.getMessages(activeConversationId);
            setMessages(data);
            setIsLoadingMessages(false);
        };
        fetchMessages();
    }, [activeConversationId]);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleConversationSelect = (convoId: string) => {
        setActiveConversationId(convoId);
        setIsChatViewOpen(true);
    }

    const activeConversation = conversations.find(c => c.id === activeConversationId);
    const filteredConversations = conversations.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const MessageBubble: React.FC<{ msg: Message }> = ({ msg }) => {
        const isCurrentUser = msg.senderId === 'current-user';

        const renderContent = () => {
            switch(msg.type) {
                case MessageType.IMAGE:
                    return <img src={msg.content} alt="attachment" className="rounded-lg max-w-xs" />;
                case MessageType.FILE:
                    return <div className="flex items-center space-x-2 bg-gray-600 p-2 rounded-lg">
                        <Icon name="file-text" className="w-6 h-6 text-purple-400" />
                        <div>
                            <p className="font-semibold">{msg.fileName}</p>
                            <p className="text-xs text-gray-400">{msg.fileSize}</p>
                        </div>
                    </div>;
                default:
                    return <p>{msg.content}</p>;
            }
        }

        return (
            <div className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : ''}`}>
                {!isCurrentUser && <img src={msg.senderPhoto} className="w-6 h-6 rounded-full" />}
                <div className={`p-3 rounded-lg max-w-md ${isCurrentUser ? 'bg-purple-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
                    {renderContent()}
                </div>
            </div>
        )
    }

    return (
        <div className="flex h-[75vh] bg-gray-800 sm:bg-gray-700/50 rounded-lg overflow-hidden">
            {/* Left Panel: Conversation List */}
            <div className={`w-full md:w-1/3 border-r border-gray-700 flex-col ${isChatViewOpen ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b border-gray-700">
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        placeholder="Search chats..."
                        className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md text-sm"
                    />
                </div>
                <div className="flex-grow overflow-y-auto">
                    {filteredConversations.map(convo => (
                        <div
                            key={convo.id}
                            onClick={() => handleConversationSelect(convo.id)}
                            className={`flex items-center p-3 cursor-pointer border-l-4 ${activeConversationId === convo.id ? 'bg-gray-900/50 border-purple-500' : 'border-transparent hover:bg-gray-800/50'}`}
                        >
                            <img src={convo.avatarUrl} className="w-12 h-12 rounded-full" />
                            <div className="flex-grow ml-3 overflow-hidden">
                                <p className="font-semibold text-white truncate">{convo.name}</p>
                                <p className="text-sm text-gray-400 truncate">{convo.lastMessage.text}</p>
                            </div>
                            {convo.unreadCount > 0 && (
                                <span className="bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full ml-2">
                                    {convo.unreadCount}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel: Chat View */}
            <div className={`w-full md:w-2/3 flex-col ${isChatViewOpen ? 'flex' : 'hidden md:flex'}`}>
                {activeConversation ? (
                    <>
                        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                            <div className="flex items-center">
                                <button onClick={() => setIsChatViewOpen(false)} className="md:hidden mr-3 text-gray-300">
                                    <Icon name="arrow-right" className="w-6 h-6 transform rotate-180" />
                                </button>
                                <img src={activeConversation.avatarUrl} className="w-10 h-10 rounded-full" />
                                <div className="ml-3">
                                    <h2 className="font-semibold text-lg text-white">{activeConversation.name}</h2>
                                    <p className="text-xs text-green-400">Online</p>
                                </div>
                            </div>
                            <div className="flex space-x-3 text-gray-400">
                                <button><Icon name="video" className="w-5 h-5"/></button>
                                <button><Icon name="search" className="w-5 h-5"/></button>
                            </div>
                        </div>
                        <div className="flex-grow p-4 overflow-y-auto bg-gray-900/30 space-y-4">
                            {messages.map(msg => <MessageBubble key={msg.id} msg={msg} />)}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="p-4 bg-gray-800">
                            <div className="flex items-center bg-gray-700 rounded-lg p-2">
                                <button className="p-2 text-gray-400 hover:text-white"><Icon name="paperclip" className="w-5 h-5"/></button>
                                <input type="text" placeholder="Type a message..." className="flex-grow bg-transparent p-2 focus:outline-none text-white" />
                                <button className="p-2 text-gray-400 hover:text-white"><Icon name="mic" className="w-5 h-5"/></button>
                                <button className="p-2 text-purple-500 hover:text-purple-400"><Icon name="send" className="w-5 h-5"/></button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="hidden md:flex items-center justify-center h-full text-gray-400">Select a conversation to start chatting.</div>
                )}
            </div>
        </div>
    );
};

export default MessagingClient;
