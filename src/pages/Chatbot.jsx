import React, { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: `Hello! I'm EcoMind, your personal sustainability assistant. 🌿\n\nI can help you with:\n• Understanding your carbon footprint\n• Tips for sustainable living\n• Carbon offsetting options\n• Eco-friendly product recommendations\n\nHow can I help you today?`
    }
  ]);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      const container = messagesEndRef.current.parentElement;
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e, customMsg = null) => {
    if (e) e.preventDefault();
    const textToSend = customMsg || input;
    if (!textToSend.trim() || loading) return;
    
    setInput('');
    setLoading(true);
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, history: messages })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.response }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I couldn't connect to the server right now. Please make sure the backend is running." }]);
    } finally {
      setLoading(false);
    }
  };

  const quickQuestions = [
    "What's a carbon footprint?",
    "How to reduce emissions at home?",
    "Best eco-friendly transportation?",
    "How does carbon offsetting work?"
  ];

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-80px)] bg-bio-bg font-fira">


      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-bio-bg">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-bio-secondary/30 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-bio-primary" style={{fontVariationSettings: "'FILL' 1"}}>smart_toy</span>
            <div>
              <h1 className="text-lg font-semibold text-bio-text">EcoMind Assistant</h1>
              <p className="text-xs text-bio-text/60">Powered by Gemini AI · Sustainability Expert</p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 flex flex-col gap-5">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-up`} style={{animationDelay: `${idx * 0.05}s`}}>
              <div className={`max-w-[85%] md:max-w-4xl ${
                msg.role === 'user'
                  ? 'bg-bio-primary text-white rounded-3xl rounded-br-sm px-5 py-4'
                  : 'bg-white text-bio-text shadow-sm border border-bio-secondary/20 rounded-3xl rounded-bl-sm px-5 py-4'
              }`}>
                {msg.role === 'ai' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-bio-bg flex items-center justify-center">
                      <span className="material-symbols-outlined text-bio-primary text-[14px]" style={{fontVariationSettings: "'FILL' 1"}}>eco</span>
                    </div>
                    <span className="text-xs font-bold text-bio-primary">EcoMind</span>
                  </div>
                )}
                <div className="text-[15px] whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-bio-secondary/20 rounded-3xl rounded-bl-sm px-5 py-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-bio-bg flex items-center justify-center">
                    <span className="material-symbols-outlined text-bio-primary text-[14px]" style={{fontVariationSettings: "'FILL' 1"}}>eco</span>
                  </div>
                  <span className="text-xs font-bold text-bio-primary">EcoMind</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-bio-primary rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                  <div className="w-2 h-2 bg-bio-secondary rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                  <div className="w-2 h-2 bg-bio-secondary/50 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="px-4 md:px-8 py-4 bg-white border-t border-bio-secondary/30">
          {/* Quick Questions */}
          <div className="max-w-6xl mx-auto flex flex-wrap gap-2 mb-4 justify-center">
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(null, q)}
                className="px-4 py-2 rounded-full border border-bio-secondary/30 text-sm text-bio-text/80 hover:bg-bio-bg hover:text-bio-primary hover:border-bio-primary transition-all whitespace-nowrap shadow-sm"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="max-w-6xl mx-auto relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about sustainability..." 
              className="w-full bg-bio-bg border border-bio-secondary/30 text-bio-text rounded-full py-3.5 pl-5 pr-14 focus:outline-none focus:border-bio-primary focus:ring-2 focus:ring-bio-primary/20 transition-all text-[15px]"
            />
            <button 
              type="submit" 
              className="absolute right-1.5 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-bio-cta text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={!input.trim() || loading}
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </form>
          <p className="text-center mt-2 text-xs text-bio-text/60">EcoMind uses Gemini AI. Responses may not always be accurate.</p>
        </div>
      </main>
    </div>
  );
}

