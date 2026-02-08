"use client"
import React, { useEffect, useState } from 'react';
import { Icons } from './Icons';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-500 ease-out ${scrolled ? 'pt-4' : 'pt-6 md:pt-8'} px-4 pointer-events-none`}>
      <nav 
        className={`pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex justify-between items-center backdrop-blur-md border ${
          scrolled 
            ? 'bg-fixora-brown/80 border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.2)] w-[95%] md:w-auto md:min-w-[600px] py-2 pl-3 pr-2 rounded-full' 
            : 'bg-fixora-brown/50 border-white/5 shadow-sm w-[95%] md:w-[90%] max-w-7xl py-4 px-6 md:px-8 rounded-full md:rounded-3xl'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer select-none">
          <div className="w-10 h-10 bg-white text-fixora-dark rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-fixora-orange translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full"></div>
            <span className="font-serif font-bold italic pt-0.5 text-lg relative z-10 group-hover:text-white transition-colors">F</span>
          </div>
          <div className={`flex flex-col justify-center transition-all duration-300 origin-left ${scrolled ? 'opacity-0 w-0 overflow-hidden md:opacity-100 md:w-auto' : 'opacity-100'}`}>
            <span className="text-xl font-serif font-bold text-white tracking-tight leading-none whitespace-nowrap">
              FIXORA<span className="text-fixora-orange">.</span>
            </span>
          </div>
        </div>
        
        {/* Center Links - Desktop */}
        <div className={`hidden md:flex items-center gap-1 transition-all duration-500 ${scrolled ? 'scale-95' : 'scale-100'}`}>
          {['Home', 'Services', 'Projects', 'Reviews'].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="px-5 py-2.5 rounded-full text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 hover:shadow-sm transition-all duration-300 relative group"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Action Button */}
        <button className="bg-fixora-orange text-white pl-5 pr-1.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-3 hover:bg-white hover:text-fixora-dark transition-all duration-300 hover:shadow-lg group shadow-fixora-orange/20 overflow-hidden relative">
          <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <span className="hidden sm:inline relative z-10">Book Now</span>
          <div className="bg-white text-fixora-orange rounded-full w-9 h-9 flex items-center justify-center group-hover:rotate-45 transition-transform duration-300 relative z-10 shadow-sm group-hover:bg-fixora-brown group-hover:text-white">
              <Icons.ArrowUpRight size={16} strokeWidth={2.5} />
          </div>
        </button>
      </nav>
    </div>
  );
};