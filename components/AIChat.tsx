import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { generateChatResponse } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';

const AIChat: React.FC = () => {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Reset messages when language changes
  useEffect(() => {
    setMessages([
      { role: 'model', text: t.aiChat.greeting, timestamp: new Date() }
    ]);
  }, [language, t.aiChat.greeting]);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const text = inputValue;
    const userMsg: ChatMessage = { role: 'user', text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    const responseText = await generateChatResponse(text, language);

    const aiMsg: ChatMessage = { role: 'model', text: responseText ?? t.aiChat.error, timestamp: new Date() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="animate-pop mb-4 flex h-[30rem] max-h-[70vh] w-[calc(100vw-2.5rem)] sm:w-[24rem] flex-col overflow-hidden rounded-3xl border border-cream/10 bg-ink/85 backdrop-blur-xl shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cream/10 p-4">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                <Bot size={18} />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-cream">{t.aiChat.header}</h3>
                <span className="flex items-center gap-1.5 text-xs text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  {t.aiChat.online}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label={t.aiChat.close}
              className="p-1.5 rounded-lg text-sand hover:text-cream hover:bg-cream/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-accent text-ink font-medium rounded-br-md'
                      : 'bg-cream/5 text-cream/80 border border-cream/10 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-cream/10 bg-cream/5 px-4 py-2.5">
                  <Loader2 size={15} className="animate-spin text-accent" />
                  <span className="text-xs text-sand">{t.aiChat.processing}</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-cream/10 p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={1000}
                placeholder={t.aiChat.placeholder}
                aria-label={t.aiChat.placeholder}
                className="field !rounded-full !py-2.5"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !inputValue.trim()}
                aria-label={t.aiChat.send}
                className="shrink-0 p-3 rounded-full bg-accent text-ink transition-opacity hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-sand-dim">{t.aiChat.poweredBy}</p>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? t.aiChat.close : t.aiChat.open}
        aria-expanded={isOpen}
        className={`p-4 rounded-full transition-all duration-300 ${
          isOpen
            ? 'bg-cream/10 border border-cream/15 text-cream rotate-90'
            : 'bg-cream text-ink hover:scale-110'
        }`}
      >
        {isOpen ? <X size={22} /> : <Sparkles size={22} />}
      </button>
    </div>
  );
};

export default AIChat;
