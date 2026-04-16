import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const languages = [
  { name: 'English', code: 'en', native: 'English' },
  { name: 'Hindi', code: 'hi', native: 'हिन्दी' },
  { name: 'Tamil', code: 'ta', native: 'தமிழ்' },
  { name: 'Telugu', code: 'te', native: 'తెలుగు' },
  { name: 'Kannada', code: 'kn', native: 'ಕನ್ನಡ' },
  { name: 'Malayalam', code: 'ml', native: 'മലയാളം' },
];

const LanguageSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (lang) => {
    setSelectedLang(lang);
    setIsOpen(false);
    // Add logic here to update the application's language (i18n)
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 group",
          isOpen ? "bg-blue-50 text-blue-600 shadow-sm" : "hover:bg-slate-50 text-slate-500 hover:text-slate-900"
        )}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
          isOpen ? "bg-white text-blue-600 shadow-sm" : "bg-slate-100 group-hover:bg-white group-hover:shadow-sm"
        )}>
           <Globe size={18} className="stroke-[2.5]" />
        </div>
        <span className="text-sm font-bold tracking-tight hidden sm:block uppercase tracking-wider">
           {selectedLang.code}
        </span>
        <ChevronDown 
            size={16} 
            className={cn(
                "transition-transform duration-300 text-slate-400 group-hover:text-blue-400 hidden sm:block",
                isOpen && "rotate-180"
            )} 
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-64 bg-white/95 backdrop-blur-xl border border-slate-100 rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] overflow-hidden z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
             <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Select Language</h4>
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>
          <div className="p-2 py-3 overflow-y-auto max-h-[400px]">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all group",
                  selectedLang.code === lang.code 
                    ? "bg-blue-600 text-white shadow-xl shadow-blue-100" 
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                )}
              >
                <div className="flex items-center gap-3">
                    <span className="text-sm">{lang.native}</span>
                    <span className={cn(
                        "text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded-lg border",
                        selectedLang.code === lang.code ? "border-white/20 text-white/80" : "border-slate-100 text-slate-400"
                    )}>
                        {lang.name}
                    </span>
                </div>
                {selectedLang.code === lang.code && <Check size={16} className="stroke-[3]" />}
              </button>
            ))}
          </div>
          <div className="p-4 bg-slate-50/30 text-center font-black text-[9px] uppercase tracking-[0.3em] text-slate-300">
             Regional Optimization Active
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
