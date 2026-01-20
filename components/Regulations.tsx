
import React, { useState, useRef } from 'react';
import { SafetyDocument, User } from '../types';
import { INITIAL_DOCUMENTS } from '../constants';
import { 
  Search, 
  Download, 
  Eye, 
  FileText, 
  Plus, 
  Trash2, 
  ArrowUpDown, 
  X,
  PlusCircle,
  Bell,
  FileUp
} from 'lucide-react';

interface RegulationsProps {
  user: User;
}

const Regulations: React.FC<RegulationsProps> = ({ user }) => {
  const [documents, setDocuments] = useState<SafetyDocument[]>(INITIAL_DOCUMENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'title' | 'date'>('date');
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State for manual entry
  const [newDoc, setNewDoc] = useState({
    title: '',
    author: '',
    description: '',
    pdfUrl: '',
    category: 'EPI'
  });

  const canManage = user.role === 'admin' || user.role === 'chef';

  const filteredDocs = documents
    .filter(doc => 
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.author.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    const doc: SafetyDocument = {
      ...newDoc,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setDocuments([doc, ...documents]);
    setShowModal(false);
    setNewDoc({ title: '', author: '', description: '', pdfUrl: '', category: 'EPI' });
    
    setNotification(`Nouveau document ajouté : ${doc.title}`);
    setTimeout(() => setNotification(null), 5000);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simulation de l'importation d'un livre
    const doc: SafetyDocument = {
      id: Date.now().toString(),
      title: file.name.replace(/\.[^/.]+$/, ""), // Enlève l'extension
      author: `${user.nom} ${user.postNom}`,
      description: `Livre importé localement : ${file.name}. Ce document contient les directives de sécurité relatives au fichier chargé.`,
      pdfUrl: URL.createObjectURL(file), // Crée un lien temporaire pour la prévisualisation
      date: new Date().toISOString().split('T')[0],
      category: 'Importé'
    };

    setDocuments([doc, ...documents]);
    setNotification(`Livre "${file.name}" importé avec succès !`);
    setTimeout(() => setNotification(null), 5000);

    // Réinitialiser le champ pour permettre de ré-importer le même fichier si besoin
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleDelete = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer ce document ?')) {
      setDocuments(documents.filter(d => d.id !== id));
    }
  };

  return (
    <div className="space-y-6 relative">
      {/* Input de fichier caché pour l'importation */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileImport} 
        className="hidden" 
        accept=".pdf,.doc,.docx,.txt"
      />

      {/* Toast Notification Simulation */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-400">
            <Bell className="animate-bounce" size={20} />
            <div>
              <p className="font-bold text-sm">Action Réussie</p>
              <p className="text-xs opacity-90">{notification}</p>
            </div>
            <button onClick={() => setNotification(null)} className="ml-2 hover:bg-white/20 p-1 rounded">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Livres de sécurité & EPI</h2>
          <p className="text-slate-500 text-sm">Gérez et consultez les guides officiels de sécurité.</p>
        </div>
        
        {canManage && (
          <div className="flex items-center gap-3">
            <button 
              onClick={triggerFileInput}
              className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all active:scale-95 shadow-sm"
            >
              <FileUp size={20} />
              Importer un livre
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all active:scale-95"
            >
              <PlusCircle size={20} />
              Ajouter
            </button>
          </div>
        )}
      </div>

      {/* Filters Area */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Rechercher par titre ou auteur..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setSortBy(sortBy === 'title' ? 'date' : 'title')}
          className="bg-white px-4 py-3 rounded-2xl border border-slate-200 text-slate-600 font-medium flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <ArrowUpDown size={18} />
          Trier par {sortBy === 'title' ? 'Titre' : 'Date'}
        </button>
      </div>

      {/* Document List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map((doc) => (
          <div key={doc.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col group overflow-hidden">
            <div className="p-6 flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <div className={`p-3 rounded-2xl ${doc.category === 'Importé' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                  <FileText size={24} />
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                  doc.category === 'Importé' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {doc.category}
                </span>
              </div>
              
              <div>
                <h4 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                  {doc.title}
                </h4>
                <p className="text-xs text-blue-500 font-semibold mt-1">Par {doc.author}</p>
              </div>

              <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed">
                {doc.description}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Publié le {doc.date}</span>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex gap-2">
              <a 
                href={doc.pdfUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all shadow-sm"
              >
                <Eye size={16} />
                Lire
              </a>
              <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-md active:scale-95">
                <Download size={16} />
                PDF
              </button>
              {canManage && (
                <button 
                  onClick={() => handleDelete(doc.id)}
                  className="bg-red-50 text-red-600 p-2.5 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm border border-red-100"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredDocs.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <FileText className="mx-auto text-slate-300 mb-4" size={48} />
          <p className="text-slate-500 font-medium">Aucun document ne correspond à votre recherche.</p>
        </div>
      )}

      {/* Admin Modal for Manual Entry */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">Ajouter un nouveau livre</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddDocument} className="p-8 space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Titre du livre</label>
                <input 
                  required
                  type="text"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-blue-500 font-medium"
                  placeholder="Ex: Manuel de Sécurité Incendie"
                  value={newDoc.title}
                  onChange={e => setNewDoc({...newDoc, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Responsable / Auteur</label>
                  <input 
                    required
                    type="text"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-blue-500 font-medium text-sm"
                    placeholder="Ex: Admin Safety"
                    value={newDoc.author}
                    onChange={e => setNewDoc({...newDoc, author: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Catégorie</label>
                  <select 
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-blue-500 font-medium text-sm"
                    value={newDoc.category}
                    onChange={e => setNewDoc({...newDoc, category: e.target.value})}
                  >
                    <option value="EPI">EPI</option>
                    <option value="Règlement">Règlement</option>
                    <option value="Urgence">Urgence</option>
                    <option value="Formation">Formation</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Lien du fichier (PDF)</label>
                <input 
                  required
                  type="url"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-blue-500 font-medium text-sm"
                  placeholder="https://..."
                  value={newDoc.pdfUrl}
                  onChange={e => setNewDoc({...newDoc, pdfUrl: e.target.value})}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Description courte</label>
                <textarea 
                  required
                  rows={3}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:outline-none focus:border-blue-500 font-medium text-sm resize-none"
                  placeholder="Décrivez brièvement le contenu du document..."
                  value={newDoc.description}
                  onChange={e => setNewDoc({...newDoc, description: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-[0.98] mt-4"
              >
                PUBLIER LE DOCUMENT
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Regulations;
