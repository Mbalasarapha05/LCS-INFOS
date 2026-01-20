
import React from 'react';
import { User, ActionCard as ActionCardType } from '../types';
import { NEWS_DATA } from '../constants';
import { 
  Vote, 
  ShieldAlert, 
  Calendar, 
  MessageSquare, 
  ChevronRight, 
  Bell,
  CheckCircle2,
  Clock
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onActionClick: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onActionClick }) => {
  const actions: ActionCardType[] = [
    { title: 'Voter', icon: 'Vote', color: 'bg-orange-500', description: 'Participez aux sondages en cours' },
    { title: 'Règlements', icon: 'ShieldAlert', color: 'bg-emerald-500', description: 'Consultez les guides de sécurité' },
    { title: 'Réunions', icon: 'Calendar', color: 'bg-purple-500', description: 'Prochaines assemblées générales' },
    { title: 'Suggestions', icon: 'MessageSquare', color: 'bg-blue-500', description: 'Boîte à idées numérique' },
  ];

  const IconMap: any = { Vote, ShieldAlert, Calendar, MessageSquare };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Welcome Section */}
      <section className="bg-gradient-to-br from-[#1E3A8A] to-blue-600 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Bonjour, {user.matricule}</h2>
          <p className="text-blue-100 max-w-lg">Bienvenue sur votre portail syndical. Retrouvez ici vos droits, les actualités et participez à la vie du syndicat.</p>
          <div className="flex gap-4 mt-6">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-white/20 flex items-center gap-2">
              <Bell size={16} />
              Voir les notifications
            </button>
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95">
              Mon Profil
            </button>
          </div>
        </div>
        <div className="absolute top-[-20%] right-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[10%] w-48 h-48 bg-blue-400/20 rounded-full blur-2xl"></div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* News Feed */}
        <section className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold text-slate-800">Dernières Infos</h3>
            <button className="text-blue-600 text-sm font-semibold hover:underline">Voir tout</button>
          </div>
          <div className="space-y-4">
            {NEWS_DATA.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex gap-5 group">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  item.category === 'Safety' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {item.category === 'Safety' ? <ShieldAlert /> : <CheckCircle2 />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      item.category === 'Safety' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.category}
                    </span>
                    <span className="text-slate-400 text-xs flex items-center gap-1 font-medium">
                      <Clock size={12} />
                      {item.date}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg group-hover:text-blue-600 transition-colors">{item.title}</h4>
                  <p className="text-slate-500 text-sm mt-1 leading-relaxed line-clamp-2">{item.content}</p>
                </div>
                <div className="flex items-center self-center opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                  <ChevronRight className="text-slate-400" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Action Grid */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-slate-800 px-2">Actions Rapides</h3>
          <div className="grid grid-cols-2 gap-4">
            {actions.map((action, idx) => {
              const IconComp = IconMap[action.icon];
              return (
                <button
                  key={idx}
                  onClick={() => onActionClick(action.title.toLowerCase())}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all text-left flex flex-col gap-4 group active:scale-95"
                >
                  <div className={`${action.color} w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <IconComp size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{action.title}</h4>
                    <p className="text-[10px] text-slate-400 font-medium leading-tight mt-1">{action.description}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mt-6">
            <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-500" />
              Statut du Service
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">Réclamations traitées</span>
                <span className="font-bold text-slate-800">85%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[85%] rounded-full"></div>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-2 italic">Dernière mise à jour: Aujourd'hui à 09:45</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
