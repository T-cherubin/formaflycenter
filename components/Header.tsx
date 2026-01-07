import React, { useState } from 'react';
import { ACADEMY_NAME } from '../constants';

interface HeaderProps {
  onNavigate: (view: 'landing' | 'register' | 'admin') => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNav = (view: 'landing' | 'register' | 'admin') => {
    onNavigate(view);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-black/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo avec image */}
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => handleNav('landing')}
          >
            {/* Logo Image */}
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-indigo-900/20 group-hover:scale-110 transition-transform overflow-hidden">
              <img 
                src="../src/assets/logo.png" 
                alt={`${ACADEMY_NAME} Logo`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback si l'image ne charge pas
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = `
                    <div class="w-full h-full bg-indigo-600 flex items-center justify-center">
                      <span class="text-white font-bold text-xl uppercase">${ACADEMY_NAME.charAt(0)}</span>
                    </div>
                  `;
                }}
              />
            </div>
            <span className="text-xl font-bold text-white tracking-tight uppercase">
              {ACADEMY_NAME}
            </span>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10">
            <button onClick={() => handleNav('landing')} className="text-slate-400 hover:text-white font-medium transition-colors">Accueil</button>
            <button onClick={() => handleNav('register')} className="text-slate-400 hover:text-white font-medium transition-colors">S'inscrire</button>
            <button 
              onClick={() => handleNav('admin')} 
              className="px-6 py-2.5 text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-semibold"
            >
              Portail Admin
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-400 p-2 focus:outline-none">
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-white/5 animate-[fadeIn_0.2s_ease-out]">
          <div className="px-4 py-6 space-y-4 flex flex-col items-center">
            <button onClick={() => handleNav('landing')} className="text-slate-300 hover:text-white font-medium text-lg py-2">Accueil</button>
            <button onClick={() => handleNav('register')} className="text-slate-300 hover:text-white font-medium text-lg py-2">S'inscrire</button>
            <button 
              onClick={() => handleNav('admin')} 
              className="w-full py-3 text-white bg-indigo-600 rounded-xl font-semibold text-center mt-2"
            >
              Portail Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};