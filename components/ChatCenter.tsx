
import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage } from '../types';
import { MOCK_USERS } from '../constants';
import { Send, Users, User as UserIcon, Search, ArrowLeft, MessageSquare, Globe } from 'lucide-react';

interface ChatCenterProps {
  currentUser: User;
}

const ChatCenter: React.FC<ChatCenterProps> = ({ currentUser }) => {
  const [activeMode, setActiveMode] = useState<'public' | 'private'>('public');
  const [selectedContact, setSelectedContact] = useState<Partial<User> | null>(null);
  const [publicMessages, setPublicMessages] = useState<ChatMessage[]>([
    { id: 'p1', senderId: 'G1-778', senderName: 'Jean Kabasele', text: "Bonjour à tous, quelqu'un sait si le bus de 16h est maintenu ?", timestamp: "10:15", isPrivate: false },
    { id: 'p2', senderId: 'G1-445', senderName: 'Pierre Lunda', text: "Oui Jean, le planning est normal aujourd'hui.", timestamp: "10:20", isPrivate: false },
  ]);
  const [privateMessages, setPrivateMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [publicMessages, privateMessages, selectedContact, activeMode]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: currentUser.matricule,
      senderName: `${currentUser.nom} ${currentUser.postNom}`,
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isPrivate: activeMode === 'private',
      receiverId: activeMode === 'private' ? selectedContact?.matricule : undefined
    };

    if (activeMode === 'public') {
      setPublicMessages([...publicMessages, newMessage]);
    } else {
      setPrivateMessages([...privateMessages, newMessage]);
    }
    setInputText('');
  };

  const filteredContacts = MOCK_USERS.filter(u => 
    `${u.nom} ${u.postNom}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPrivateConvo = () => {
    return privateMessages.filter(m => 
      (m.senderId === currentUser.matricule && m.receiverId === selectedContact?.matricule) ||
      (m.senderId === selectedContact?.matricule && m.receiverId === currentUser.matricule)
    );
  };

  return (
    <div className="max-w-6xl mx-auto bg-white h-[calc(100vh-180px)] rounded-[2.5rem] shadow-xl border border-slate-100 flex overflow-hidden animate-in fade-in duration-500">
      
      {/* Left Sidebar (Contacts / Public Switch) */}
      <div className={`w-full md:w-80 border-r border-slate-100 flex flex-col bg-slate-50/30 ${selectedContact && activeMode === 'private' ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-6 bg-white border-b border-slate-100 space-y-4">
          <h2 className="text-xl font-bold text-slate-800">Messagerie</h2>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => { setActiveMode('public'); setSelectedContact(null); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${activeMode === 'public' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              <Globe size={14} /> Public
            </button>
            <button 
              onClick={() => setActiveMode('private')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${activeMode === 'private' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              <Users size={14} /> Privé
            </button>
          </div>
        </div>

        {activeMode === 'private' ? (
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text"
                  placeholder="Rechercher un collègue..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1">
              {filteredContacts.map(contact => (
                <button
                  key={contact.matricule}
                  onClick={() => setSelectedContact(contact)}
                  className={`w-full p-4 flex items-center gap-3 transition-all hover:bg-white border-l-4 ${selectedContact?.matricule === contact.matricule ? 'bg-white border-blue-600' : 'border-transparent'}`}
                >
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">
                    {contact.nom?.[0]}{contact.postNom?.[0]}
                  </div>
                  <div className="text-left overflow-hidden">
                    <p className="font-bold text-sm text-slate-800 truncate">{contact.nom} {contact.postNom}</p>
                    <p className="text-[10px] text-slate-400 font-medium truncate">{contact.dept} • {contact.domaine}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-full">
              <Globe size={32} />
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm">Espace Public</p>
              <p className="text-xs text-slate-500 leading-relaxed">Discutez avec tous les membres du syndicat G1 en temps réel.</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 flex flex-col bg-white ${!selectedContact && activeMode === 'private' ? 'hidden md:flex' : 'flex'}`}>
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {activeMode === 'private' && selectedContact && (
              <button onClick={() => setSelectedContact(null)} className="md:hidden p-2 hover:bg-slate-100 rounded-full">
                <ArrowLeft size={20} />
              </button>
            )}
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-600 text-white rounded-xl">
                {activeMode === 'public' ? <Globe size={20} /> : <UserIcon size={20} />}
              </div>
              <div>
                <h3 className="font-bold text-slate-800">
                  {activeMode === 'public' ? 'Discussion Publique' : selectedContact ? `${selectedContact.nom} ${selectedContact.postNom}` : 'Sélectionnez un contact'}
                </h3>
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                  {activeMode === 'public' ? 'Tous les travailleurs G1' : 'Conversation privée chiffrée'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Messages list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          {(activeMode === 'public' ? publicMessages : getPrivateConvo()).map((msg) => (
            <div key={msg.id} className={`flex ${msg.senderId === currentUser.matricule ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] md:max-w-[60%] space-y-1 ${msg.senderId === currentUser.matricule ? 'items-end' : 'items-start'}`}>
                {msg.senderId !== currentUser.matricule && (
                  <p className="text-[10px] font-bold text-slate-400 ml-1 uppercase">{msg.senderName}</p>
                )}
                <div className={`p-4 rounded-2xl text-sm shadow-sm leading-relaxed ${
                  msg.senderId === currentUser.matricule 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                }`}>
                  {msg.text}
                  <p className={`text-[9px] mt-2 text-right ${msg.senderId === currentUser.matricule ? 'text-blue-100' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}
          {activeMode === 'private' && !selectedContact && (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                <MessageSquare size={40} />
              </div>
              <p className="text-slate-500 font-medium">Choisissez un collègue pour démarrer une conversation privée.</p>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input area */}
        {(activeMode === 'public' || selectedContact) && (
          <div className="p-6 bg-white border-t border-slate-100">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={activeMode === 'public' ? "Dites quelque chose à tout le monde..." : `Message pour ${selectedContact?.nom}...`}
                className="flex-1 bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-all font-medium text-sm"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-5 rounded-2xl shadow-lg transition-all active:scale-95"
              >
                <Send size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatCenter;
