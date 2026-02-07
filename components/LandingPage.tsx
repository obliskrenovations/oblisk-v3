
import React from 'react';
import { Calculator, FileText, Briefcase, ChevronRight, BarChart3, Globe } from 'lucide-react';
import { Country } from '../types';
import { getTranslation } from '../utils';

interface LandingPageProps {
  onEnter: () => void;
  onEnterManagement: () => void;
  onEnterAccounting: () => void;
  onGoToWebsite: () => void;
  country: Country;
  onCountryChange: (country: Country) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnter, onEnterManagement, onEnterAccounting, onGoToWebsite, country, onCountryChange }) => {
  const t = (key: any) => getTranslation(country, key);

  return (
    <div className="min-h-screen bg-[#545e46] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Texture Overlay */}
      <img 
        src="https://file-service-alpha.internal.replit.com/ri/user-65004383/e13f41a8-65b2-4d51-89e4-84c1f93f545a" 
        alt="Texture" 
        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay pointer-events-none scale-110"
      />

      {/* Top Left - Back to Website */}
      <button 
        onClick={onGoToWebsite}
        className="absolute top-8 left-8 z-30 flex items-center gap-2 text-white/60 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
      >
        <Globe size={16} /> Visit Main Website
      </button>

      {/* Country Selector - Absolute Top Center */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 bg-white/10 backdrop-blur-md p-1.5 rounded-full flex shadow-xl w-64 ring-1 ring-white/30 animate-in fade-in slide-in-from-top-4 duration-1000">
          <button onClick={() => onCountryChange('UK')} className={`flex-1 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${country === 'UK' ? 'bg-white text-[#545e46] shadow-md scale-105' : 'text-white hover:bg-white/10'}`}>
              <span className="text-lg">🇬🇧</span> UK
          </button>
          <button onClick={() => onCountryChange('ES')} className={`flex-1 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${country === 'ES' ? 'bg-white text-[#545e46] shadow-md scale-105' : 'text-white hover:bg-white/10'}`}>
              <span className="text-lg">🇪🇸</span> ES
          </button>
      </div>

      <div className="z-10 w-full max-w-5xl text-center flex flex-col items-center mt-12">
        
        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-[0.2em] uppercase mb-4 drop-shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
          OBLISK
        </h1>
        <p className="text-white/80 text-xl tracking-[0.5em] uppercase font-light mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          QUOTE CALCULATOR & CRM
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-4">
          {/* Quote Calculator Card */}
          <div 
            onClick={onEnter}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 cursor-pointer hover:bg-white/20 transition-all duration-300 hover:scale-[1.02] group text-left relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="text-white" />
            </div>
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:rotate-3 transition-transform duration-300">
              <Calculator size={32} className="text-[#545e46]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{t('quoteCalculator')}</h2>
            <p className="text-white/70 text-sm leading-relaxed">
              {t('quoteCalculatorDesc')}
            </p>
          </div>

          {/* Project Management Card */}
          <div 
            onClick={onEnterManagement}
            className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 rounded-2xl p-8 cursor-pointer hover:border-white/50 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group text-left relative overflow-hidden ring-1 ring-white/10"
          >
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="text-white" />
            </div>
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:-rotate-3 transition-transform duration-300">
              <Briefcase size={32} className="text-[#545e46]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{t('projectManagement')}</h2>
            <p className="text-white/70 text-sm leading-relaxed">
              {t('projectManagementDesc')}
            </p>
          </div>

          {/* Accounting Card (Active) */}
          <div 
            onClick={onEnterAccounting}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 cursor-pointer hover:bg-white/20 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group text-left relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="text-white" />
            </div>
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:rotate-6 transition-transform duration-300 border border-white/10">
              <FileText size={32} className="text-[#545e46]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{t('accounting')}</h2>
            <p className="text-white/70 text-sm leading-relaxed">
              {t('accountingDesc')}
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 text-white/30 text-xs font-medium tracking-widest">
        v2.1.0 • OBLISK SUITE
      </div>
    </div>
  );
};

export default LandingPage;
