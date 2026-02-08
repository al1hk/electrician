"use client"
import React from 'react';
import { Icons } from './Icons';

export const SimpleSolutions: React.FC = () => {
  return (
    <section className="bg-fixora-brown py-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          
          {/* Left: Images Grid */}
          <div className="grid grid-cols-2 gap-6 h-full relative">
             {/* Decorative Circle */}
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-white/10 rounded-full z-0"></div>

            <div className="col-span-1 row-span-2 rounded-[2rem] overflow-hidden h-[500px] md:h-full relative group shadow-2xl border border-white/5">
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
               <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2934&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Plumber" />
               <div className="absolute bottom-6 left-6 z-20 bg-fixora-brown/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-bold text-white border border-white/10">Plumbing</div>
            </div>
            
            <div className="col-span-1 rounded-[2rem] overflow-hidden h-56 md:h-72 bg-white/5 relative group shadow-xl border border-white/5">
               <img src="https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=2787&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" alt="Tools" />
            </div>
            
            <div className="col-span-1 flex flex-col justify-center px-4">
                <div className="w-12 h-1 bg-fixora-orange mb-6"></div>
                <h3 className="font-serif text-3xl mb-4 leading-tight text-white">Professional care <br/> at your door</h3>
                <p className="text-sm text-white/50">Fast, reliable, and premium quality service guaranteed.</p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col justify-center pl-0 md:pl-16">
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-white mb-16 relative leading-[0.95]">
              Making home <br />
              solutions simple
              <Icons.Hammer className="absolute -top-8 right-0 md:right-1/4 text-fixora-orange w-20 h-20 transform -rotate-12 fill-fixora-orange/10 stroke-1" />
            </h2>

            <div className="space-y-12 border-t border-white/10 pt-12">
               <div className="flex flex-col sm:flex-row justify-between items-end gap-8">
                   <div className="max-w-md">
                       <h4 className="font-serif text-3xl mb-4 text-white">Your home, expertly handled</h4>
                       <p className="text-base text-white/50 leading-relaxed">
                           Turn chores into chill time. Our team of certified professionals takes care of everything while you focus on what truly matters to you.
                       </p>
                       <a href="#" className="inline-block mt-6 text-fixora-orange font-bold border-b border-fixora-orange pb-1 hover:text-white hover:border-white transition-colors">Learn How It Works</a>
                   </div>
                   
                   <div className="w-full sm:w-56 h-32 rounded-2xl overflow-hidden relative group border border-white/10">
                        <div className="absolute inset-0 bg-fixora-orange/20 group-hover:bg-transparent transition-colors z-10"></div>
                        <img src="https://images.unsplash.com/photo-1621905252507-b35a5f9ad001?q=80&w=2906&auto=format&fit=crop" className="w-full h-full object-cover" alt="Hand" />
                   </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};