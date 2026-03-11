import React, { useState } from 'react';
import { MapPin, Globe, LayoutDashboard, X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from '../../types';
import { TRANSLATIONS } from '../../constants';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (p: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = TRANSLATIONS;

  const navItems: { id: Page, label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.about },
    { id: 'projects', label: t.projects },
    { id: 'impact', label: t.impact },
    { id: 'volunteer', label: t.volunteer },
    { id: 'donate', label: t.donate },
    { id: 'issuance', label: 'إصدار الشهادات' },
    { id: 'verify', label: t.verify },
    { id: 'news', label: t.news },
    { id: 'contact', label: t.contact },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-stone-200 shadow-sm" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <MapPin size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-stone-900 leading-tight">خارطة وطن</h1>
              <p className="text-[10px] text-emerald-600 font-bold tracking-widest uppercase">Khartat Watan</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  currentPage === item.id 
                    ? 'bg-emerald-600 text-white shadow-md' 
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="h-6 w-[1px] bg-stone-200 mx-2"></div>

            <button 
              onClick={() => setCurrentPage('admin')}
              className="p-2 text-stone-400 hover:text-emerald-600 transition-colors"
            >
              <LayoutDashboard size={20} />
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-stone-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-stone-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setCurrentPage(item.id); setIsOpen(false); }}
                  className="block w-full text-right px-4 py-3 text-base font-medium text-stone-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
