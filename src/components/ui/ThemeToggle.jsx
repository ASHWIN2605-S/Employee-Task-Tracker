import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button 
      onClick={toggleTheme}
      className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-blue-400 text-slate-500 shadow-sm transition-all shadow-slate-200/50 dark:shadow-slate-900/50 active:scale-95 group"
      title="Toggle Theme"
    >
      {isDarkMode ? (
        <Sun size={18} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform" />
      ) : (
        <Moon size={18} strokeWidth={2.5} className="group-hover:rotate-12 transition-transform" />
      )}
    </button>
  );
};

export default ThemeToggle;
