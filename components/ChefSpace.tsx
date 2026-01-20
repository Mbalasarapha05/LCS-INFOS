
import React, { useState } from 'react';
import { Lock, ShieldAlert, Send, LogOut, KeyRound, Terminal, ShieldCheck } from 'lucide-react';
import { User } from '../types';

interface ChefSpaceProps {
  user: User;
}

const ChefSpace: React.FC<ChefSpaceProps> = ({ user }) => {
  const [isLocked, setIsLocked] = useState(true);
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState(false);
  const [messages, setMessages] = useState([
    { id: '1', sender: 'Direction Générale', text: "Note de service : Les budgets Q3 ont été approuvés.", time: "08:30" },
    { id: '2', sender: 'Manager RH', text: "Le protocole de sécurité LCS@2024 est entré en vigueur.", time: "11:15" }
  ]);
  const [input, setInput] = useState('');

  const correctCode = "LCS@3442";

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (accessCode === correctCode) {
      setIsLocked(false);
      setError(false);
    } else {
      setError(true);
      setAccessCode('');
      // Petit effet de vibration sur erreur (visuel via CSS)
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { 
      id: Date.now().toString(), 
      sender: `${user.nom} (${user.role.toUpperCase()})`, 
      text: input, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }]);
    setInput('');
  };

  if (isLocked) {
    return (
      <div className="max-w-xl mx-auto mt-12 p-1 bg-slate-950 rounded-[3rem] shadow-2xl animate-in zoom-in duration-500">
        <div className="bg-slate-900 rounded-[2.8rem] p-10 text-center space-y-8 border border-slate-800">
          <div className="relative mx-auto w-24 h-24">
            <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-amber-400 to-amber-600 w-full h-full rounded-3xl flex items-center justify-center shadow-2xl shadow-amber-900/40">
              <KeyRound size={44} className="text-slate-950" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-white tracking-tight uppercase">Direction & Management</h2>
            <p className="text-slate-400 text-sm font-medium">Zone à accès restreint. Authentification requise par jeton LCS.</p>
          </div>
          
          <form onSubmit={handleUnlock} className="space-y-6">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/50 group-focus-within:text-amber-500 transition-colors">
                <Terminal size={20} />
              </div>
              <input
                type="text"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="Entrez le code de sécurité..."
                className={`w-full bg-slate-950/50 border-2 ${error ? 'border-red-500/50 ring-4 ring-red-500/10' : 'border-slate-800 focus:border-amber-500/50'} rounded-2xl py-5 pl-12 pr-6 text-white placeholder:text-slate-700 focus:outline-none transition-all font-mono tracking-widest text-center`}
              />
            </div>
            
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-red-400 text-xs font-bold animate-bounce">
                IDENTIFIANT NON RECONNU - ACCÈS RÉVOQUÉ
              </div>
            )}

            <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-5 rounded-2xl transition-all shadow-xl shadow-amber-900/20 active:scale-[0.98] uppercase tracking-tighter">
              Initialiser la session
            </button>
          </form>

          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-600 font-black uppercase tracking-[0.2em]">
            <ShieldCheck size={12} />
            Protocole de sécurité AES-256
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-slate-950 h-[calc(100vh-200px)] rounded-[3rem] shadow-2xl border border-slate-800 flex flex-col overflow-hidden animate-in fade-in duration-700">
      <div className="bg-slate-900 p-6 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-2xl border border-amber-500/20">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h3 className="font-black text-white tracking-tight">CANAL DIRECTION</h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Liaison Sécurisée Active</p>
            </div>
          </div>
        </div>
        <button 
          onClick={() => { setIsLocked(true); setAccessCode(''); }}
          className="p-3 text-slate-500 hover:text-white hover:bg-slate-800 rounded-2xl transition-all border border-transparent hover:border-slate-700"
        >
          <LogOut size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender.includes(user.nom) ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] space-y-2 ${msg.sender.includes(user.nom) ? 'items-end' : 'items-start'}`}>
              <p className="text-[10px] font-black text-amber-500/70 ml-1 uppercase tracking-widest">{msg.sender}</p>
              <div className={`p-5 rounded-[2rem] text-sm shadow-2xl ${
                msg.sender.includes(user.nom) 
                  ? 'bg-amber-500 text-slate-950 font-bold rounded-tr-none' 
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
              }`}>
                {msg.text}
                <div className={`text-[9px] mt-3 flex items-center justify-end gap-1 ${msg.sender.includes(user.nom) ? 'text-slate-900/60' : 'text-slate-500'}`}>
                   {msg.time}
                   <ShieldCheck size={10} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-slate-900 border-t border-slate-800">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Écrire une directive confidentielle..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500/50 transition-all font-medium text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-amber-500 hover:bg-amber-400 disabled:opacity-20 text-slate-950 p-5 rounded-2xl shadow-xl shadow-amber-900/20 transition-all active:scale-95"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChefSpace;
