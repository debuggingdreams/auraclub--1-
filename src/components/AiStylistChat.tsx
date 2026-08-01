import React, { useState } from 'react';
import { Sparkles, MessageSquare, X, Send, User, Bot } from 'lucide-react';

export const AiStylistChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<
    { sender: 'user' | 'stylist'; text: string }[]
  >([
    {
      sender: 'stylist',
      text: 'Greetings. I am your AURACLUB AI Head Stylist. How may I assist you in crafting your effortless personal presence today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/fashion-concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, history: messages }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { sender: 'stylist', text: data.reply || 'Allow us to curate your presence.' },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'stylist',
          text: 'Our stylists recommend our signature Cashmere Trench Coat and Soft Nappa Leather Crescent Bag for effortless presence.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#121212] hover:bg-black text-[#FAF9F6] p-4 rounded-full shadow-2xl flex items-center gap-2 border border-[#C19A6B]/50 transition-all transform hover:scale-105 cursor-pointer"
          aria-label="Open AI Fashion Concierge"
        >
          <Sparkles className="w-5 h-5 text-[#C19A6B]" />
          <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider pr-1">
            AI Stylist
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-[#FAF9F6] rounded-3xl shadow-2xl border border-[#EAE7DC] overflow-hidden flex flex-col h-[500px]">
          {/* Header */}
          <div className="p-4 bg-[#121212] text-[#FAF9F6] flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-[#C19A6B]/20 rounded-full border border-[#C19A6B]/40">
                <Sparkles className="w-4 h-4 text-[#C19A6B]" />
              </div>
              <div>
                <h3 className="font-editorial text-lg font-light tracking-wide">
                  AURACLUB Concierge
                </h3>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#C19A6B]">
                  AI Personal Stylist
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="p-4 flex-1 overflow-y-auto space-y-3 bg-[#F5F3EE]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${
                  m.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {m.sender === 'stylist' && (
                  <div className="w-6 h-6 rounded-full bg-[#121212] flex items-center justify-center text-[#C19A6B] flex-shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl text-xs max-w-[82%] font-light leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#121212] text-white rounded-br-none'
                      : 'bg-white text-[#121212] rounded-bl-none shadow-2xs border border-[#EAE7DC]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-gray-500 italic p-2">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-[#C19A6B]" />
                <span>Curating response...</span>
              </div>
            )}
          </div>

          {/* Form Input */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-white border-t border-[#EAE7DC] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for styling advice, outfits..."
              className="flex-1 p-2.5 rounded-xl bg-[#F5F3EE] text-xs font-medium text-[#121212] focus:outline-none focus:ring-1 focus:ring-[#121212]"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2.5 bg-[#121212] hover:bg-black text-[#FAF9F6] rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
