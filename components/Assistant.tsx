
import React, { useState, useRef, useEffect } from 'react';
import { Send, User as UserIcon, Bot, Loader2 } from 'lucide-react';
import { askUnionAssistant } from '../services/geminiService';
import { User } from '../types';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface AssistantProps {
  user: User;
}

const Assistant: React.FC<AssistantProps> = ({ user }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: `Bonjour ${user.matricule}! Je suis votre Assistant Syndicat Pro. Comment puis-je vous aider aujourd'hui concernant le département ${user.dept} ?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    const response = await askUnionAssistant(userMessage, user.dept, user.role);
    
    setMessages(prev => [...prev, { role: 'assistant', text: response }]);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm flex flex-col h-[calc(100vh-200px)] lg:h-[600px] border border-slate-100 overflow-hidden">
      <div className="bg-blue-50 px-6 py-4 border-b border-blue-100 flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Bot className="text-white w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800">Assistant Syndical IA</h3>
          <p className="text-xs text-blue-600 font-medium">En ligne • Optimisé par Gemini</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'}`}>
                {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200 shadow-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <Bot size={16} className="text-slate-600" />
              </div>
              <div className="bg-slate-100 p-4 rounded-2xl flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span className="text-xs text-slate-500 font-medium tracking-tight">L'assistant réfléchit...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Posez votre question sur vos droits ou la sécurité..."
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white shadow-inner"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
