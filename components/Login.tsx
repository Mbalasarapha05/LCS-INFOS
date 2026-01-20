
import React, { useState } from 'react';
import { DEPARTEMENTS } from '../constants';
import { ShieldCheck, User as UserIcon, Building2, ChevronRight, AlertCircle, Phone, Briefcase } from 'lucide-react';
import { Role, User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    matricule: '',
    nom: '',
    postNom: '',
    domaine: '',
    telephone: '',
    dept: DEPARTEMENTS[0]
  });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const upperMatricule = formData.matricule.trim().toUpperCase();

    if (!upperMatricule.startsWith('G1')) {
      setError('Le matricule doit commencer par G1');
      return;
    }

    // Basic validation for mandatory fields
    if (!formData.nom || !formData.postNom || !formData.domaine || !formData.telephone) {
      setError('Tous les champs sont obligatoires');
      return;
    }

    let role: Role = 'travailleur';
    if (upperMatricule === 'G1ADMIN') role = 'admin';
    else if (upperMatricule.includes('CHEF')) role = 'chef';

    onLogin({
      ...formData,
      matricule: upperMatricule,
      role
    });
  };

  const inputClass = "w-full bg-slate-50 border-2 border-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 rounded-2xl py-3.5 pl-12 pr-4 transition-all focus:outline-none text-slate-700 font-semibold placeholder:text-slate-300 text-sm";
  const labelClass = "text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1 mb-1 block";

  return (
    <div className="min-h-screen bg-[#1E3A8A] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-xl w-full animate-in fade-in zoom-in duration-500 relative z-10">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden">
          <div className="p-6 text-center bg-slate-50 border-b border-slate-100">
            <div className="bg-blue-600 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-xl shadow-blue-200">
              <ShieldCheck size={32} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Espace Syndicat G1</h1>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mt-1">Complétez votre profil pour continuer</p>
          </div>

          <form onSubmit={handleLogin} className="p-8 space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm font-bold border border-red-100 animate-in shake duration-300">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className={labelClass}>Matricule</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text" required placeholder="G1-XXXX"
                    value={formData.matricule}
                    onChange={(e) => setFormData({...formData, matricule: e.target.value})}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className={labelClass}>Département</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select
                    value={formData.dept}
                    onChange={(e) => setFormData({...formData, dept: e.target.value})}
                    className={`${inputClass} appearance-none cursor-pointer`}
                  >
                    {DEPARTEMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className={labelClass}>Nom</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text" required placeholder="Votre nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({...formData, nom: e.target.value})}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className={labelClass}>Post-nom</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text" required placeholder="Votre post-nom"
                    value={formData.postNom}
                    onChange={(e) => setFormData({...formData, postNom: e.target.value})}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className={labelClass}>Domaine</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text" required placeholder="Ex: Maintenance"
                    value={formData.domaine}
                    onChange={(e) => setFormData({...formData, domaine: e.target.value})}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className={labelClass}>Téléphone</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="tel" required placeholder="+243..."
                    value={formData.telephone}
                    onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group mt-4"
            >
              ACCÉDER AU PORTAIL
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
