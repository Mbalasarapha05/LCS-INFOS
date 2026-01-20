
import React from 'react';
import { 
  Home, 
  Vote, 
  ShieldCheck, 
  Users, 
  MessageSquare, 
  LogOut, 
  Zap,
  User as UserIcon,
  ShieldAlert,
  MessagesSquare,
  KeySquare
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, activeTab, setActiveTab, onLogout, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Accueil', icon: Home },
    { id: 'profile', label: 'Mon Profil', icon: UserIcon },
    { id: 'messages', label: 'Messagerie', icon: MessagesSquare },
    { id: 'votes', label: 'Votes / Sondages', icon: Vote },
    { id: 'regulations', label: 'Règlements & EPI', icon: ShieldCheck },
    { id: 'meetings', label: 'Réunions', icon: Users },
    { id: 'assistant', label: 'Assistant IA', icon: Zap },
    { id: 'suggestions', label: 'Suggestions', icon: MessageSquare },
  ];

  const showChefSpace = user.role === 'admin' || user.role === 'chef';

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsOpen(false)} />}

      <aside className={`fixed top-0 left-0 h-full bg-[#1E3A8A] text-white w-64 transform transition-transform duration-300 ease-in-out z-50 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg text-blue-900">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">Syndicat Pro</h2>
              <p className="text-blue-300 text-[10px] font-bold uppercase tracking-widest">Espace Sécurisé</p>
            </div>
          </div>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-1">
          {/* User Preview */}
          <div className="mb-6 px-2 py-4 bg-blue-900/50 rounded-2xl border border-blue-700/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold shadow-lg">
                {user.nom[0]}{user.postNom[0]}
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-sm truncate">{user.nom} {user.postNom}</p>
                <p className="text-[10px] text-blue-300 truncate">{user.dept}</p>
              </div>
            </div>
          </div>

          <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest px-4 mb-2">Menu Principal</p>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-blue-200 hover:bg-blue-800'
              }`}
            >
              <item.icon size={18} />
              <span className="font-bold text-sm">{item.label}</span>
            </button>
          ))}

          {showChefSpace && (
            <>
              <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest px-4 mt-6 mb-2">Haute Hiérarchie</p>
              <button
                onClick={() => { setActiveTab('chefspace'); setIsOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all border border-amber-500/30 ${
                  activeTab === 'chefspace' ? 'bg-amber-600 text-slate-950 shadow-lg' : 'text-amber-200 hover:bg-amber-900/40'
                }`}
              >
                <KeySquare size={18} />
                <span className="font-bold text-sm">Espace Direction</span>
              </button>
            </>
          )}
        </div>

        <div className="p-4 border-t border-blue-800">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-blue-200 hover:bg-red-900/40 hover:text-red-300 transition-colors">
            <LogOut size={18} />
            <span className="font-bold text-sm">Déconnexion</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
