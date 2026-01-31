import { createContext, useState, useContext, useEffect } from 'react';
import { chatbotAPI } from '../services/api';

const ChatbotContext = createContext();

export const useChatbot = () => {
    const context = useContext(ChatbotContext);
    if (!context) {
        throw new Error('useChatbot must be used within ChatbotProvider');
    }
    return context;
};

export const ChatbotProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [sessionId, setSessionId] = useState(null);
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        // Generate session ID
        const id = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        setSessionId(id);

        // Load suggestions
        loadSuggestions();

        // Add welcome message
        setMessages([{
            role: 'assistant',
            content: 'مرحباً! أنا مساعد Kam Tech الذكي. كيف يمكنني مساعدتك اليوم؟\n\nHello! I\'m Kam Tech\'s AI assistant. How can I help you today?'
        }]);
    }, []);

    const loadSuggestions = async () => {
        try {
            const response = await chatbotAPI.getSuggestions();
            setSuggestions(response.data.suggestions);
        } catch (error) {
            console.error('Failed to load suggestions:', error);
        }
    };

    const sendMessage = async (message) => {
        if (!message.trim()) return;

        // Add user message
        const userMessage = { role: 'user', content: message };
        setMessages(prev => [...prev, userMessage]);
        setLoading(true);

        try {
            const response = await chatbotAPI.query({
                message,
                sessionId
            });

            // Add assistant response
            const assistantMessage = {
                role: 'assistant',
                content: response.data.response
            };
            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            console.error('Chatbot error:', error);
            const errorMessage = {
                role: 'assistant',
                content: 'عذراً، حدث خطأ. يرجى المحاولة مرة أخرى أو الاتصال بالدعم.\n\nSorry, an error occurred. Please try again or contact support.'
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const clearChat = async () => {
        try {
            if (sessionId) {
                await chatbotAPI.clearSession(sessionId);
            }
            setMessages([{
                role: 'assistant',
                content: 'مرحباً! أنا مساعد Kam Tech الذكي. كيف يمكنني مساعدتك اليوم؟\n\nHello! I\'m Kam Tech\'s AI assistant. How can I help you today?'
            }]);
        } catch (error) {
            console.error('Failed to clear chat:', error);
        }
    };

    const toggleChatbot = () => {
        setIsOpen(prev => !prev);
    };

    const value = {
        isOpen,
        messages,
        loading,
        suggestions,
        sendMessage,
        clearChat,
        toggleChatbot,
        setIsOpen
    };

    return <ChatbotContext.Provider value={value}>{children}</ChatbotContext.Provider>;
};
