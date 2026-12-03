import React, { useState, useRef, useEffect } from 'react';
import { UserPreferences, ChatMessage } from '../types';
import { getChatResponse } from '../services/geminiService';
import { Send, Bot, User, Zap, Loader2, Lightbulb, TrendingDown, Clock, Scale } from 'lucide-react';

interface AiCoachProps {
  userPrefs: UserPreferences;
}

const AiCoach: React.FC<AiCoachProps> = ({ userPrefs }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: `Hello! I'm your Smart NutriCoach. I've analyzed your profile. With a €${userPrefs.budget} budget, we should focus on high-yield staples like lentils and bulk grains this week.`,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionChips = [
    { label: "Budget-friendly protein", icon: TrendingDown },
    { label: "Quick prep tips", icon: Clock },
    { label: "Healthy brain-fuel", icon: Lightbulb },
    { label: "Macro balance basics", icon: Scale },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || inputValue;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: textToSend.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseText = await getChatResponse(messages, userMsg.text, userPrefs);
      
      const aiMsg: ChatMessage = {
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-16rem)] bg-white/40 backdrop-blur-3xl rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-white relative overflow-hidden animate-in fade-in slide-in-from-bottom-12 duration-1000">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none" />
        
        <div className="bg-slate-900 p-10 md:p-14 flex items-center justify-between relative z-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-transparent" />
            <div className="flex items-center gap-6 relative z-10">
                <div className="bg-emerald-500 p-4 rounded-3xl shadow-2xl shadow-emerald-900/50 relative transform hover:rotate-6 transition-transform">
                    <Zap className="w-8 h-8 text-white" />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">NutriCoach</h2>
                    <div className="flex items-center gap-3 mt-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">Local Knowledge Engine • €{userPrefs.budget} Limit</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-10 md:p-16 space-y-12 custom-scrollbar relative z-10">
            {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                return (
                    <div key={idx} className={`flex w-full animate-in ${isUser ? 'justify-end slide-in-from-right-12' : 'justify-start slide-in-from-left-12'} duration-700`}>
                        <div className={`flex max-w-[85%] md:max-w-[75%] gap-6 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`flex-shrink-0 w-14 h-14 rounded-[1.75rem] flex items-center justify-center mt-2 shadow-2xl transition-all duration-500 ${
                                isUser ? 'bg-white border border-slate-100' : 'bg-gradient-to-br from-emerald-500 to-teal-600'
                            }`}>
                                {isUser ? <User className="w-7 h-7 text-slate-400" /> : <Bot className="w-7 h-7 text-white" />}
                            </div>
                            <div className={`p-8 md:p-10 rounded-[3rem] text-[16px] leading-relaxed shadow-xl border ${
                                isUser 
                                    ? 'bg-slate-900 text-white border-slate-800 rounded-tr-none' 
                                    : 'bg-white/90 text-slate-700 border-white/50 rounded-tl-none backdrop-blur-2xl'
                            }`}>
                                <div className="prose prose-slate max-w-none">
                                    {msg.text}
                                </div>
                                <div className={`text-[9px] mt-6 font-black uppercase tracking-widest opacity-30 ${isUser ? 'text-right' : 'text-left'}`}>
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
            {isLoading && (
                 <div className="flex w-full justify-start animate-in fade-in duration-300">
                    <div className="flex max-w-[75%] gap-6 flex-row">
                        <div className="flex-shrink-0 w-14 h-14 rounded-[1.75rem] flex items-center justify-center mt-2 bg-gradient-to-br from-emerald-500 to-teal-600 shadow-2xl">
                            <Bot className="w-7 h-7 text-white" />
                        </div>
                        <div className="bg-white/80 p-8 rounded-[3rem] rounded-tl-none border border-white shadow-sm flex items-center gap-6">
                            <div className="flex gap-2">
                                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-bounce" />
                            </div>
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Searching Local Data</span>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        <div className="p-10 md:p-16 pt-0 relative z-20">
            {!isLoading && messages.length < 5 && (
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-8 animate-in slide-in-from-bottom-4 duration-1000 delay-500">
                    {suggestionChips.map((chip, i) => (
                        <button 
                            key={i} 
                            onClick={() => handleSend(chip.label)}
                            className="flex items-center gap-3 px-6 py-4 bg-white/60 hover:bg-white border border-white rounded-2xl text-slate-600 hover:text-emerald-600 transition-all shadow-sm hover:shadow-md whitespace-nowrap group"
                        >
                            <chip.icon className="w-4 h-4 group-hover:scale-125 transition-transform" />
                            <span className="text-sm font-black tracking-tight">{chip.label}</span>
                        </button>
                    ))}
                </div>
            )}

            <div className="relative">
                <textarea 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                    placeholder={`Ask your smart coach...`}
                    className="w-full bg-white/80 backdrop-blur-xl border-2 border-white focus:border-emerald-500/50 p-8 pr-32 rounded-[2.5rem] shadow-2xl outline-none transition-all placeholder:text-slate-300 font-medium text-slate-700 min-h-[100px] resize-none"
                />
                <button 
                    onClick={() => handleSend()}
                    disabled={!inputValue.trim() || isLoading}
                    className="absolute right-6 bottom-6 bg-slate-900 hover:bg-black disabled:bg-slate-200 text-white p-6 rounded-[1.75rem] transition-all shadow-xl group"
                >
                    {isLoading ? <Loader2 className="animate-spin" /> : <Send className="group-hover:translate-x-1 transition-transform" />}
                </button>
            </div>
        </div>
    </div>
  );
};

export default AiCoach;