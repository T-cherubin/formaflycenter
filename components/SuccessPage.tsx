
import React, { useEffect, useState } from 'react';
import { Registration } from '../types';
import { generateConfirmationMessage } from '../services/geminiService';
import { ACADEMY_NAME } from '../constants';

interface Props {
  registration: Registration;
  onDone: () => void;
}

const AIWritingLoader = () => (
  <div className="space-y-4 py-4">
    <div className="flex items-center space-x-3 mb-6">
      <div className="flex space-x-1">
        <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
      </div>
      <span className="text-sm font-medium text-indigo-400 animate-pulse uppercase tracking-widest">IA en rédaction...</span>
    </div>
    
    <div className="space-y-4">
      <div className="h-3 bg-white/5 rounded-full w-3/4 animate-pulse"></div>
      <div className="h-3 bg-white/5 rounded-full w-full animate-pulse"></div>
      <div className="h-3 bg-white/5 rounded-full w-5/6 animate-pulse"></div>
      <div className="pt-4 space-y-4">
        <div className="h-3 bg-white/5 rounded-full w-1/2 animate-pulse"></div>
        <div className="h-20 bg-indigo-500/5 rounded-2xl w-full animate-pulse"></div>
      </div>
    </div>
  </div>
);

export const SuccessPage: React.FC<Props> = ({ registration, onDone }) => {
  const [aiMessage, setAiMessage] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessage = async () => {
      const [msg] = await Promise.all([
        generateConfirmationMessage(registration),
        new Promise(resolve => setTimeout(resolve, 2000))
      ]);
      setAiMessage(msg);
      setLoading(false);
    };
    fetchMessage();
  }, [registration]);

  return (
    <div className="max-w-2xl mx-auto py-16 px-4">
      <div className="bg-slate-900 rounded-[32px] shadow-2xl overflow-hidden border border-white/10">
        <div className="p-16 bg-gradient-to-b from-indigo-600/20 to-transparent flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-48 h-48 bg-indigo-500/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          
          <div className="w-24 h-24 bg-indigo-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-indigo-900/40 relative z-10 transform rotate-12">
            <svg className="w-12 h-12 text-white transform -rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-4xl font-black text-white mb-3 relative z-10 tracking-tight">C'est Partit !</h2>
          <p className="text-indigo-300 font-medium relative z-10 text-lg">Bienvenue chez {ACADEMY_NAME}, {registration.firstName}.</p>
        </div>
        
        <div className="p-10 text-left pt-0">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-8 border border-white/10 relative min-h-[250px]">
            <div className="absolute top-6 right-6 flex items-center">
              <span className="flex h-2.5 w-2.5 mr-2">
                <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">IA {ACADEMY_NAME}</span>
            </div>
            
            {loading ? (
              <AIWritingLoader />
            ) : (
              <div className="prose prose-invert max-w-none text-slate-300 whitespace-pre-wrap leading-relaxed animate-[fadeIn_0.6s_ease-out] text-sm sm:text-base">
                {aiMessage}
              </div>
            )}
          </div>
          
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={() => window.print()} 
              className="py-4 px-6 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center justify-center group"
            >
              <svg className="w-5 h-5 mr-3 text-indigo-400 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
              </svg>
              Imprimer le Reçu
            </button>
            <button 
              onClick={onDone} 
              className="py-4 px-6 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/40"
            >
              Tableau de Bord
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
