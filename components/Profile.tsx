
import React from 'react';
import { User, Phone, Briefcase, Hash, Building, ShieldCheck, Mail } from 'lucide-react';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  const profileFields = [
    { label: 'Nom Complet', value: `${user.nom} ${user.postNom}`, icon: User },
    { label: 'Matricule', value: user.matricule, icon: Hash },
    { label: 'Domaine', value: user.domaine, icon: Briefcase },
    { label: 'Téléphone', value: user.telephone, icon: Phone },
    { label: 'Département', value: user.dept, icon: Building },
    { label: 'Statut / Rôle', value: user.role.toUpperCase(), icon: ShieldCheck },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-32 relative">
          <div className="absolute -bottom-12 left-8">
            <div className="w-24 h-24 rounded-3xl bg-white p-1 shadow-xl">
              <div className="w-full h-full rounded-2xl bg-slate-100 flex items-center justify-center text-blue-600 font-bold text-3xl">
                {user.nom[0]}{user.postNom[0]}
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-16 pb-8 px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">{user.nom} {user.postNom}</h2>
              <p className="text-blue-600 font-semibold">{user.domaine}</p>
            </div>
            <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all active:scale-95 shadow-lg">
              Modifier mes infos
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 border-t border-slate-50 bg-slate-50/50">
          {profileFields.map((field, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 group hover:border-blue-200 transition-all">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                <field.icon size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{field.label}</p>
                <p className="font-bold text-slate-800">{field.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl flex items-start gap-4">
        <div className="bg-amber-100 text-amber-700 p-2 rounded-lg">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h4 className="font-bold text-amber-900">Informations Certifiées</h4>
          <p className="text-sm text-amber-800/80 leading-relaxed mt-1">
            Vos informations de profil sont utilisées pour la validation des votes syndicaux et la sécurité sur le site. Veillez à ce qu'elles soient toujours à jour.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
