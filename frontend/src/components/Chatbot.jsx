import { useState, useRef, useEffect } from 'react';
import { Send, Bot } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';

const Chatbot = () => {
    const [messages, setMessages] = useState([
        { role: 'system', content: 'Hello! 👋 I am your AI health assistant. Ask me anything about health, wellness, or navigating the app!' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { role: 'user', content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const data = await api.chat(input);
            const botMessage = { role: 'system', content: data.reply };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            console.error(error);
            setMessages((prev) => [...prev, { role: 'system', content: 'Sorry, I am having trouble right now. Please try again.' }]);
        }
        setLoading(false);
    };

    return (
        <div className="card" style={{ height: '500px', display: 'flex', flexDirection: 'column', padding: '0' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#f8fafc', borderTopLeftRadius: '0.5rem', borderTopRightRadius: '0.5rem' }}>
                <Bot size={24} color="#0ea5e9" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>AI Health Assistant</h3>
                <span style={{
                    marginLeft: 'auto', padding: '0.15rem 0.5rem', borderRadius: '999px',
                    fontSize: '0.65rem', fontWeight: '600', background: '#dcfce7', color: '#166534'
                }}>ONLINE</span>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {messages.map((msg, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            display: 'flex',
                            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            backgroundColor: msg.role === 'user' ? '#0ea5e9' : '#f1f5f9',
                            color: msg.role === 'user' ? 'white' : '#1e293b',
                            padding: '0.75rem 1rem',
                            borderRadius: '1rem',
                            maxWidth: '80%',
                            borderBottomRightRadius: msg.role === 'user' ? '0' : '1rem',
                            borderTopLeftRadius: msg.role === 'system' ? '0' : '1rem',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                            whiteSpace: 'pre-line',
                            fontSize: '0.9rem',
                            lineHeight: '1.5'
                        }}
                    >
                        {msg.content}
                    </motion.div>
                ))}
                {loading && (
                    <div style={{
                        alignSelf: 'flex-start', color: '#64748b', fontSize: '0.875rem',
                        display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem'
                    }}>
                        <div style={{
                            display: 'flex', gap: '4px'
                        }}>
                            {[0, 1, 2].map(i => (
                                <div key={i} style={{
                                    width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#94a3b8',
                                    animation: `bounce 1.4s infinite ease-in-out both`,
                                    animationDelay: `${i * 0.16}s`
                                }} />
                            ))}
                        </div>
                        <span>Thinking...</span>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={sendMessage} style={{ padding: '0.75rem 1rem', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Ask a health question..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={loading}
                    style={{ borderRadius: '2rem', fontSize: '0.9rem' }}
                />
                <button type="submit" className="btn btn-primary" style={{ borderRadius: '50%', width: '40px', height: '40px', padding: 0, flexShrink: 0 }} disabled={loading}>
                    <Send size={18} />
                </button>
            </form>

            <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
      `}</style>
        </div>
    );
};

export default Chatbot;
