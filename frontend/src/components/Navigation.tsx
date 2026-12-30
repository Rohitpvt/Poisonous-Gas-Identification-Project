import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Activity, MapPin, BarChart3, Brain, Zap, ShieldAlert, Cpu, Award } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'insights', label: 'Research Insights', icon: Award },
    { id: 'gis-map', label: 'GIS Map', icon: MapPin },
    { id: 'eda', label: 'EDA Studio', icon: BarChart3 },
    { id: 'models', label: 'Benchmarks', icon: Cpu },
    { id: 'shap', label: 'Explainable AI', icon: Brain },
    { id: 'simulator', label: 'Simulator', icon: Zap },
    { id: 'advisory', label: 'Health Alert', icon: ShieldAlert },
  ];

  return (
    <header className="fixed top-3 left-0 right-0 z-50 flex justify-center px-2 sm:px-4 pointer-events-none">
      <nav className="pointer-events-auto bg-white/95 backdrop-blur-xl px-2.5 py-1.5 flex items-center justify-between gap-2 max-w-6xl w-full rounded-2xl sm:rounded-full border border-black/5 shadow-[0_8px_25px_-8px_rgba(0,0,0,0.12)] transition-all">
        
        {/* Brand Logo & Title */}
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          aria-label="LandfillPlume-AI home"
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-black/[0.04] transition-all text-left flex-shrink-0 group cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-[#C23721] flex items-center justify-center text-white shadow-[0_2px_6px_rgba(194,55,33,0.35)] group-hover:scale-105 transition-transform flex-shrink-0">
            <Flame className="w-3.5 h-3.5 fill-white text-white" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-extrabold text-[#171719] text-xs sm:text-sm tracking-tight whitespace-nowrap">
              LandfillPlume<span className="text-[#C23721]">AI</span>
            </span>
            <span className="hidden 2xl:inline-block px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-[#C23721]/10 text-[#C23721] rounded-full border border-[#C23721]/20">
              Ghazipur
            </span>
          </div>
        </button>

        {/* Desktop Navigation Tabs (Compact Centered Strip) */}
        <div className="hidden xl:flex items-center gap-0.5 bg-[#F4F5F7] p-1 rounded-full border border-black/[0.04]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative z-10 flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap select-none cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[#4B4E54] hover:text-[#171719] hover:bg-black/[0.03]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-[#171719] rounded-full shadow-[0_2px_8px_rgba(23,23,25,0.25)] z-[-1]"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-[#FF8C6B]' : 'text-[#5F6368]'}`} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Medium Screen / Laptop Navigation (Icons + Short Labels) */}
        <div className="hidden md:flex xl:hidden items-center gap-0.5 bg-[#F4F5F7] p-1 rounded-full border border-black/[0.04]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.label}
                className={`relative z-10 p-1.5 px-2 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[#4B4E54] hover:text-[#171719]'
                }`}
                title={item.label}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTabMid"
                    className="absolute inset-0 bg-[#171719] rounded-full shadow-[0_2px_8px_rgba(23,23,25,0.25)] z-[-1]"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-[#FF8C6B]' : 'text-[#5F6368]'}`} aria-hidden="true" />
                <span className="text-[11px] max-w-[80px] truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dataset Mode Pill (honest status — static/historical dataset, not a live feed) */}
        <div className="flex items-center flex-shrink-0 pl-1">
          <div
            className="bg-[#F8F9FA] border border-black/[0.08] rounded-full px-2.5 py-1 flex items-center gap-1.5 text-[11px] font-medium text-[#4B4E54]"
            title="Uses historical static datasets and client-side simulation models"
          >
            <span className="inline-flex rounded-full h-2 w-2 bg-sky-600 flex-shrink-0" aria-hidden="true"></span>
            <span className="whitespace-nowrap font-semibold text-[#1E2024] text-[11px]">
              Demo Mode
            </span>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-4 left-3 right-3 pointer-events-auto bg-white/95 backdrop-blur-xl p-1.5 flex justify-between items-center z-50 rounded-2xl border border-black/10 shadow-[0_12px_32px_rgba(0,0,0,0.18)]"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`p-2 rounded-xl relative transition-all flex flex-col items-center flex-1 cursor-pointer ${
                isActive ? 'text-white' : 'text-[#4B4E54]'
              }`}
              title={item.label}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNavTabMobile"
                  className="absolute inset-0 bg-[#171719] rounded-xl shadow-sm z-[-1]"
                  transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                />
              )}
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF8C6B]' : ''}`} aria-hidden="true" />
            </button>
          );
        })}
      </nav>
    </header>
  );
};
