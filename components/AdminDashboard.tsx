
import React, { useState } from 'react';
import { Registration, TrainingType, PaymentMode } from '../types';
import { ACADEMY_NAME } from '../constants';

interface Props {
  registrations: Registration[];
}

export const AdminDashboard: React.FC<Props> = ({ registrations }) => {
  const [filterType, setFilterType] = useState<TrainingType | 'All'>('All');
  const [filterPayment, setFilterPayment] = useState<PaymentMode | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = registrations.filter(r => {
    const matchType = filterType === 'All' || r.trainingType === filterType;
    const matchPayment = filterPayment === 'All' || r.paymentMode === filterPayment;
    const matchSearch = r.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                      r.lastName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchType && matchPayment && matchSearch;
  });

  const exportToCSV = () => {
    // En-têtes CSV proprement structurés
    const headers = [
      "ID Inscription",
      "Date Inscription",
      "Nom",
      "Postnom",
      "Prénom",
      "Email",
      "Téléphone",
      "Langue Choisie",
      "Formule de Cours",
      "Niveau de l'étudiant",
      "Prix ($)",
      "Mode de Paiement",
      "Jours Sélectionnés",
      "Heures de Disponibilité",
      "Motivation / Autres"
    ].join(",");

    const rows = filtered.map(reg => {
      // Nettoyage des données pour éviter les conflits avec les virgules CSV
      const clean = (val: any) => `"${String(val || '').replace(/"/g, '""')}"`;
      
      return [
        clean(reg.id),
        clean(new Date(reg.timestamp).toLocaleString('fr-FR')),
        clean(reg.lastName),
        clean(reg.postName),
        clean(reg.firstName),
        clean(reg.email),
        clean(reg.phone),
        clean(reg.language),
        clean(reg.trainingType),
        clean(reg.level),
        reg.price,
        clean(reg.paymentMode),
        clean(reg.selectedDays?.join('; ')),
        clean(reg.availabilityHours),
        clean(reg.motive === 'Autres' ? reg.otherMotive : reg.motive)
      ].join(",");
    });

    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${ACADEMY_NAME.toLowerCase()}_export_data_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bg-black min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Gestion des Inscriptions</h1>
          <p className="text-slate-500 mt-2 text-lg">Centralisez et analysez vos données académiques {ACADEMY_NAME}.</p>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex bg-slate-900 rounded-2xl shadow-2xl p-3 border border-white/5">
             <div className="flex flex-col border-r border-white/10 px-6">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Total Étudiants</span>
                <span className="text-3xl font-black text-white">{registrations.length}</span>
             </div>
             <div className="flex flex-col px-6">
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-1">Revenu Total</span>
                <span className="text-3xl font-black text-white">${registrations.reduce((acc, curr) => acc + curr.price, 0)}</span>
             </div>
          </div>
          <button 
            onClick={exportToCSV}
            disabled={filtered.length === 0}
            className="flex items-center px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/20 disabled:opacity-30 disabled:cursor-not-allowed h-fit"
          >
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
            </svg>
            Exporter CSV Structuré
          </button>
        </div>
      </div>

      <div className="bg-slate-900/50 rounded-3xl shadow-2xl border border-white/5 overflow-hidden backdrop-blur-sm">
        <div className="p-6 bg-white/5 border-b border-white/5 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input 
              type="text" 
              placeholder="Rechercher un étudiant..." 
              className="pl-12 pr-4 py-3 w-full rounded-xl bg-black border border-white/10 text-white outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-3 rounded-xl bg-black border border-white/10 text-slate-300 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            onChange={(e) => setFilterType(e.target.value as any)}
          >
            <option value="All">Tous les types</option>
            <option value="Groupe">Groupe</option>
            <option value="Individuelle">Individuel</option>
          </select>
          <select 
            className="px-4 py-3 rounded-xl bg-black border border-white/10 text-slate-300 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            onChange={(e) => setFilterPayment(e.target.value as any)}
          >
            <option value="All">Tout paiement</option>
            <option value="Airtel Money">Airtel Money</option>
            <option value="Orange Money">Orange Money</option>
            <option value="Mobile Money">Mobile Money</option>
            <option value="M-Pesa">M-Pesa</option>
          </select>
          <div className="flex items-center justify-end px-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
            {filtered.length} Inscriptions
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 text-slate-400 uppercase text-[10px] font-black tracking-[0.2em]">
              <tr>
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Étudiant</th>
                <th className="px-8 py-5">Langue</th>
                <th className="px-8 py-5">Type de formation</th>
                <th className="px-8 py-5">Mode de paiement</th>
                <th className="px-8 py-5">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((reg) => (
                <tr key={reg.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6 text-sm text-slate-500">
                    {new Date(reg.timestamp).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-8 py-6">
                    <div className="font-bold text-white group-hover:text-indigo-400 transition-colors">{reg.firstName} {reg.lastName}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{reg.email}</div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${reg.language === 'Anglais' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                      {reg.language}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm">
                    <div className="font-semibold text-slate-300">{reg.trainingType}</div>
                    <div className="text-indigo-400 font-black text-xs mt-0.5">${reg.price}</div>
                  </td>
                  <td className="px-8 py-6 text-sm">
                    <div className="text-slate-400 font-medium">{reg.paymentMode}</div>
                  </td>
                  <td className="px-8 py-6 text-xs text-slate-500 max-w-[200px]">
                    <p className="line-clamp-2 leading-relaxed">
                      {reg.trainingType === 'Individuelle' ? `${reg.selectedDays?.join(', ')} | ${reg.availabilityHours}` : reg.motive}
                    </p>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center text-slate-600">
                    <div className="flex flex-col items-center">
                      <svg className="w-16 h-16 text-slate-800 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.618.309a2 2 0 01-1.789 0l-.618-.309a6 6 0 00-3.86-.517l-2.387.477a2 2 0 00-1.022.547l-.364.364a1 1 0 00.293 1.707l1.042.417a8 8 0 006.182 0l1.042-.417a1 1 0 00.293-1.707l-.364-.364z"></path></svg>
                      <p className="text-lg font-medium">Aucun étudiant ne correspond à cette recherche.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
