
import React, { useState } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Assistant from './components/Assistant';
import Regulations from './components/Regulations';
import Profile from './components/Profile';
import ChefSpace from './components/ChefSpace';
import ChatCenter from './components/ChatCenter';
import { User, Role } from './types';
import { Menu, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    if (!user) return null;

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} onActionClick={(id) => setActiveTab(id)} />;
      case 'profile':
        return <Profile user={user} />;
      case 'messages':
        return <ChatCenter currentUser={user} />;
      case 'assistant':
        return <Assistant user={user} />;
      case 'regulations':
        return <Regulations user={user} />;
      case 'chefspace':
        return <ChefSpace user={user} />;
      default:
        return (
          <div className="bg-white p-12 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
            <h3 className="text-2xl font-bold text-slate-800">Module en construction</h3>
            <p className="text-slate-500 max-w-sm mt-2">La section "{activeTab}" sera disponible prochainement.</p>
            <button onClick={() => setActiveTab('dashboard')} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold">
              Retour au tableau de bord
            </button>
          </div>
        );
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <main className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 rounded-lg">
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-bold text-slate-800 capitalize">
              {activeTab === 'dashboard' ? 'Tableau de Bord' : 
               activeTab === 'chefspace' ? 'Zone Chef Sécurisée' : 
               activeTab === 'regulations' ? 'Sécurité / EPI' : 
               activeTab === 'profile' ? 'Mon Profil' : 
               activeTab === 'messages' ? 'Messagerie Syndicale' : 
               activeTab.replace('-', ' ')}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full">
          {renderContent()}
        </div>
        
        <footer className="p-8 text-center text-slate-400 text-sm border-t border-slate-100 bg-white font-bold">
          &copy; 2024 Espace Syndicat Pro &bull; G1 Sécurité Maximale
        </footer>
      </main>
    </div>
  );
};

export default App;
