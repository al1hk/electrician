"use client"
import type { FC } from 'react';
import {Icons} from './Icons';

export const Excellence: FC = () => {
  return (
    <section className="bg-fixora-brown text-fixora-cream py-32 px-6 md:px-12 overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fixora-orange/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        <div className="relative h-[600px] md:h-[600px] flex flex-col justify-center items-center text-center">
          
          {/* Top Left Image - Floating */}
          <div className="absolute top-0 left-0 md:left-24 hidden lg:block animate-float">
            <div className="w-56 h-40 rounded-2xl overflow-hidden mb-3 border border-white/10 shadow-2xl rotate-[-4deg] hover:rotate-0 transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1505798577917-a65157d3320a?q=80&w=2940&auto=format&fit=crop" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" alt="Detail" />
            </div>
            <p className="text-xs max-w-[150px] text-left opacity-60 font-mono tracking-wide text-white">EST. 2024</p>
          </div>

           {/* Top Right Controls */}
           <div className="absolute top-0 right-0 flex items-center gap-6">
              <a href="#" className="underline text-sm opacity-60 hover:opacity-100 transition-opacity text-white">View Our <br/> Stories</a>
              <button className="bg-fixora-orange w-16 h-16 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_30px_rgba(217,93,57,0.4)] group">
                  <Icons.Play size={24} className="fill-white ml-1 group-hover:scale-90 transition-transform" />
              </button>
           </div>

          {/* Center Heading */}
          <div className="relative z-20 max-w-5xl mx-auto mt-16 md:mt-0">
            <div className="inline-flex items-center gap-2 px-6 py-2 border border-white/10 bg-white/5 backdrop-blur-sm rounded-full text-xs uppercase tracking-widest mb-10 text-fixora-orange">
                <span className="w-2 h-2 rounded-full bg-fixora-orange animate-pulse"></span>
                Smart Care Solutions
            </div>
            <h2 className="text-5xl md:text-8xl font-serif leading-[0.9] tracking-tight text-white">
              Experience excellence <br />
              <span className="text-white/30 italic">in every corner</span> of <br />
              your home
            </h2>
          </div>

          {/* Bottom Left Icon */}
          <div className="absolute bottom-12 left-0 md:left-1/4 transform -translate-x-1/2 hidden md:flex items-center gap-6 animate-float-delayed">
             <div className="w-20 h-20 bg-fixora-green rounded-full flex items-center justify-center shadow-lg border-4 border-fixora-brown">
                 <Icons.Droplet size={36} className="text-white" />
             </div>
             <p className="text-xs max-w-[180px] text-left opacity-60 leading-relaxed text-white">
                 One call is all it takes — our complete home services bring comfort to your doorstep.
             </p>
          </div>

          {/* Right Floating Image */}
          <div className="absolute bottom-0 right-0 md:right-32 bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-2xl text-fixora-cream w-64 animate-float">
            <div className="h-44 rounded-xl overflow-hidden mb-4 relative">
                <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors"></div>
                <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2938&auto=format&fit=crop" className="w-full h-full object-cover" alt="Worker" />
            </div>
            <div className="flex justify-between items-center px-2 pb-1">
                <span className="text-sm font-medium tracking-wide">Check Availability</span>
                <div className="w-8 h-8 rounded-full bg-white text-fixora-dark flex items-center justify-center">
                    <Icons.ArrowUpRight size={16} />
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};