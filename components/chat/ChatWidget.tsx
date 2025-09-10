import React, { useState, useRef, useEffect } from 'react';
import type { UserRole, ChatMessage } from '../../types';
import { XMarkIcon, PaperAirplaneIcon, ChatIcon, SparklesIcon } from '../icons';

interface ChatWidgetProps {
    userRole: UserRole | null;
    messages: ChatMessage[];
    onSendMessage: (text: string) => void;
    onOpenAuthModal: () => void;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ userRole, messages, onSendMessage, onOpenAuthModal }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputText.trim() && userRole) {
            onSendMessage(inputText);
            setInputText('');
        }
    };
    
    const toggleChat = () => setIsOpen(prev => !prev);

    const BotAvatar: React.FC = () => (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center flex-shrink-0">
            <SparklesIcon className="w-5 h-5 text-white" />
        </div>
    );

    return (
        <>
            <button
                onClick={toggleChat}
                className="fixed bottom-6 right-6 bg-primary text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center hover:bg-primary-dark transition-all duration-300 ease-in-out transform hover:scale-110 z-50"
                aria-label={isOpen ? "Close chat" : "Open chat"}
            >
                {isOpen ? <XMarkIcon className="w-8 h-8"/> : <ChatIcon className="w-8 h-8" />}
            </button>
            
            <div className={`fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl transition-all duration-300 ease-in-out origin-bottom-right z-50 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                <div className="flex flex-col h-[60vh] max-h-[600px]">
                    <header className="bg-gradient-to-br from-primary to-primary-dark text-white p-4 rounded-t-2xl flex justify-between items-center shadow-md">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <BotAvatar />
                                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-white"></span>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Help Assistant</h3>
                                <p className="text-xs text-white/80">Online</p>
                            </div>
                        </div>
                        <button onClick={toggleChat} aria-label="Close chat" className="p-1 rounded-full hover:bg-white/20 transition-colors">
                            <XMarkIcon className="w-6 h-6"/>
                        </button>
                    </header>
                    
                    <div className="flex-1 p-4 overflow-y-auto bg-gray-100 space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'bot' && <BotAvatar />}
                                <div className={`max-w-xs px-4 py-3 rounded-2xl ${
                                    msg.sender === 'user' 
                                        ? 'bg-primary text-white rounded-br-none' 
                                        : 'bg-white text-gray-800 rounded-bl-none shadow-sm'
                                }`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <footer className="p-3 border-t bg-white rounded-b-2xl">
                        {userRole ? (
                             <form onSubmit={handleSendMessage} className="relative flex items-center">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Type a message..."
                                    className="w-full pl-4 pr-12 py-3 border-transparent rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
                                    aria-label="Chat input"
                                />
                                <button 
                                    type="submit" 
                                    className="absolute right-2 bg-primary text-white p-2 rounded-full hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                                    disabled={!inputText.trim()} 
                                    aria-label="Send message"
                                >
                                    <PaperAirplaneIcon className="w-5 h-5" />
                                </button>
                            </form>
                        ) : (
                            <div className="text-center p-4">
                                <p className="text-gray-600 text-sm mb-3">Please sign in to start chatting with our AI assistant.</p>
                                <button 
                                    onClick={() => {
                                        onOpenAuthModal();
                                        toggleChat();
                                    }} 
                                    className="bg-primary text-white font-semibold py-2.5 px-6 rounded-full hover:bg-primary-dark transition-all duration-300 transform hover:scale-105"
                                >
                                    Sign In to Chat
                                </button>
                            </div>
                        )}
                    </footer>
                </div>
            </div>
        </>
    );
};

export default ChatWidget;