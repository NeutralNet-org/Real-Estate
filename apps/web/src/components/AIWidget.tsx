'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export default function AIWidget({ tenantName }: { tenantName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    setMessages([
      {
        id: 'msg-init',
        sender: 'assistant',
        text: `Hello! I am your AI Property Assistant for ${tenantName}. How can I help you today? You can ask me about listings, rental requirements, booking viewings, or agency guidelines.`,
        timestamp: new Date(),
      },
    ]);
  }, [tenantName]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const queryText = input;
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and smart responses based on listings and FAQs
    setTimeout(() => {
      let reply = "I'm searching our local knowledge base and active properties...";
      
      const query = queryText.toLowerCase();
      if (query.includes('pool') || query.includes('sunset') || query.includes('villa')) {
        reply = `We have a beautiful "Modern Sunset Heights Villa" in Los Angeles. It features 4 bedrooms, 4.5 bathrooms, an infinity pool, smart home automation, and a custom wine cellar for $1,250,000. Would you like me to connect you with Sarah Connor to arrange a viewing?`;
      } else if (query.includes('office') || query.includes('commercial') || query.includes('loft')) {
        reply = `I found a "Downtown Core Loft Office" in San Francisco. It offers 1,800 sqft of open brick-and-beam layout, meeting rooms, and high-speed fiber internet for $3,400/month. Let me know if you'd like to schedule an inspection!`;
      } else if (query.includes('rent') || query.includes('maintenance')) {
        reply = `Rent payments and maintenance requests can be easily managed through our Client Portal. To request maintenance, simply go to your dashboard, upload a photo/description, and we will dispatch a certified contractor within 24 hours.`;
      } else if (query.includes('document') || query.includes('buying') || query.includes('offer')) {
        reply = `To place an offer, you will need to provide a government-issued ID, a mortgage pre-approval letter (or proof of funds), and a signed purchasing agreement. Our agents can help you prepare these documents.`;
      } else {
        reply = `Thank you for your question. As your virtual assistant, I can confirm that ${tenantName} handles residential, commercial, and luxury properties in the region. Let me know if you would like me to list our available properties, or if I should escalate this request to one of our licensed agents!`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `msg-asst-${Date.now()}`,
          sender: 'assistant',
          text: reply,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Chat Container */}
      {isOpen && (
        <div className="mb-4 w-[360px] sm:w-[400px] h-[500px] rounded-2xl border border-border/40 bg-background/95 backdrop-blur-md shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-none">Property Assistant</h4>
                <span className="text-[10px] text-white/70">Online • Powered by RAG</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="rounded-full hover:bg-white/10 p-1.5 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Message List */}
          <div 
            ref={scrollRef}
            className="flex-1 p-4 overflow-y-auto space-y-4 text-sm bg-muted/20"
          >
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-2 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'assistant' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                }`}>
                  {msg.sender === 'assistant' ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                </div>
                <div className={`p-3 rounded-2xl ${
                  msg.sender === 'assistant' 
                    ? 'bg-card text-foreground rounded-tl-none border border-border/30' 
                    : 'bg-primary text-primary-foreground rounded-tr-none'
                }`}>
                  <p className="leading-relaxed">{msg.text}</p>
                  <span className="block text-[9px] mt-1 text-right opacity-60">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 max-w-[80%]">
                <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <div className="p-3 rounded-2xl bg-card border border-border/30 rounded-tl-none flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Form Input */}
          <form 
            onSubmit={handleSend}
            className="p-3 border-t border-border/40 bg-background/50 flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything about homes or leases..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-muted/50 border border-border/30 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button 
              type="submit"
              className="bg-primary hover:bg-primary/90 text-primary-foreground p-2 rounded-xl transition-all active:scale-95 shadow-md shadow-primary/10"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all shadow-primary/20 relative"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-accent text-[9px] text-accent-foreground font-bold flex items-center justify-center">1</span>
          </span>
        )}
      </button>
    </div>
  );
}
