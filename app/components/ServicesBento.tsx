"use client"
import React from 'react';
import { Icons } from './Icons';

export const ServicesBento: React.FC = () => {
  return (
    <section className="bg-fixora-brown pb-32 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Top Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12">
          <h2 className="text-6xl md:text-8xl font-serif text-white max-w-4xl leading-[0.9]">
            Easy living starts <br/> with our service
          </h2>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem] md:min-w-[420px] shadow-xl hover:shadow-2xl transition-shadow duration-300 backdrop-blur-sm">
             <div className="flex justify-between items-center mb-8">
               <h3 className="font-serif text-2xl text-white">Easy living services</h3>
               <div className="bg-fixora-orange/10 p-2 rounded-full">
                  <Icons.Wrench className="text-fixora-orange" size={24} />
               </div>
             </div>
             <div className="flex gap-3 flex-wrap">
               <button className="bg-transparent border border-white/20 px-6 py-3 rounded-full text-xs font-bold text-white hover:bg-white hover:text-fixora-brown transition-colors">Services</button>
               <button className="bg-fixora-orange text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"><Icons.Plus size={18}/></button>
               <button className="bg-transparent border border-white/20 px-6 py-3 rounded-full text-xs font-bold text-white hover:bg-white hover:text-fixora-brown transition-colors">Home Repair</button>
             </div>
          </div>
        </div>

        {/* Info Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
           <div className="flex gap-6 items-center group">
              <button className="bg-fixora-orange text-white p-5 rounded-2xl shadow-lg shadow-fixora-orange/30 group-hover:scale-110 transition-transform duration-300">
                <Icons.Zap size={28} fill="currentColor" />
              </button>
              <button className="bg-white/5 text-white border border-white/10 px-8 py-5 rounded-2xl text-sm font-bold tracking-wide hover:bg-white/10 transition-colors">SCHEDULE NOW</button>
           </div>
           
           <div className="flex gap-6 items-start">
              <div className="bg-white/5 border border-white/10 p-3 rounded-xl shadow-sm">
                  <Icons.Plug className="text-fixora-orange" size={28} />
              </div>
              <div className="flex flex-col gap-2">
                <a href="#" className="font-bold underline text-lg block text-white hover:text-fixora-orange transition-colors">Learn Our <br/> Services</a>
                <p className="text-xs text-white/50 max-w-[220px] leading-relaxed">
                    Turn chores into chill time—our team takes care of everything while you focus.
                </p>
              </div>
           </div>

           <div className="flex gap-6 items-center">
             <div className="w-20 h-24 bg-white/10 rounded-2xl overflow-hidden shrink-0 shadow-md rotate-3 hover:rotate-0 transition-transform duration-300 border border-white/5">
                <img src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2839&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" alt="Washer" />
             </div>
             <div>
                <h4 className="font-serif text-2xl mb-1 text-white">Trusted doorstep</h4>
                <p className="text-xs text-white/50 max-w-[200px]">One call is all it takes—our complete home services bring comfort.</p>
             </div>
           </div>
        </div>

        {/* Dark Bento Grid Wrapper - using similar tone but distinct */}
        <div className="bg-[#1C1311] rounded-[3.5rem] p-8 md:p-14 text-white shadow-2xl relative overflow-hidden border border-white/5">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
                
                {/* Col 1 */}
                <div className="md:col-span-4 flex flex-col gap-8">
                   <div className="bg-[#F8E8D4] text-fixora-brown p-10 rounded-[2.5rem] h-full min-h-[320px] flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500 shadow-xl group">
                      <h3 className="text-5xl font-serif leading-none">Exquisite <br/> care for <br/> elegant spaces</h3>
                      <div className="flex gap-3 mt-6 items-center">
                         <div className="flex -space-x-3">
                             <img src="https://picsum.photos/50/50?random=13" className="w-12 h-12 rounded-full border-2 border-[#F8E8D4]" alt="User" />
                             <img src="https://picsum.photos/50/50?random=14" className="w-12 h-12 rounded-full border-2 border-[#F8E8D4]" alt="User" />
                         </div>
                         <span className="text-xs font-bold max-w-[100px] leading-tight opacity-70">Crafting homes with heart</span>
                         <div className="ml-auto bg-fixora-brown text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                            <Icons.ArrowUpRight size={16} />
                         </div>
                      </div>
                   </div>
                   <div className="bg-[#2D2D2D] p-8 rounded-[2.5rem] flex items-center justify-center aspect-video hover:bg-[#333] transition-colors relative overflow-hidden group border border-white/5">
                       <div className="absolute inset-0 bg-fixora-orange/10 scale-0 group-hover:scale-100 transition-transform rounded-full blur-2xl"></div>
                       <Icons.Briefcase size={48} className="text-white/50 relative z-10" strokeWidth={1} />
                   </div>
                </div>

                {/* Col 2 */}
                <div className="md:col-span-4 flex flex-col gap-8">
                   <div className="bg-white/5 border border-white/10 text-white p-8 rounded-[2.5rem] hover:-translate-y-2 transition-transform duration-500 shadow-xl backdrop-blur-sm">
                      <div className="flex justify-between items-start mb-6">
                         <h3 className="font-serif text-3xl leading-tight">Your home <br/> deserves <br/> the best</h3>
                         <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shadow-sm border border-white/5">
                             <Icons.Hammer className="text-fixora-orange" size={24} />
                         </div>
                      </div>
                      <p className="text-sm text-white/50 mb-2 leading-relaxed">We care about your home as much as you do. Quality guaranteed.</p>
                   </div>
                   
                   <div className="bg-white/5 rounded-[2.5rem] overflow-hidden relative group h-[300px] shadow-xl border border-white/10">
                      <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2938&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" alt="House" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-end">
                         <h3 className="text-white font-serif text-3xl mb-4">Sparking joy</h3>
                         <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-xl text-xs font-bold w-max hover:bg-white hover:text-fixora-brown transition-all">Learn More</button>
                      </div>
                   </div>
                </div>

                {/* Col 3 */}
                <div className="md:col-span-4 bg-[#6BA2D6] rounded-[2.5rem] overflow-hidden relative min-h-[400px] group shadow-xl">
                   <img src="https://images.unsplash.com/photo-1595814433015-e6f5ce69614e?q=80&w=2940&auto=format&fit=crop" className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-700" alt="Worker" />
                   <div className="absolute top-8 right-8 bg-white/20 backdrop-blur-md p-4 rounded-full">
                       <Icons.Star className="text-white fill-white" size={24} />
                   </div>
                   <div className="absolute bottom-8 left-8 right-8">
                       <h3 className="text-white font-serif text-4xl mb-2">Expert Staff</h3>
                       <p className="text-white/80 text-sm">Background checked & trained.</p>
                   </div>
                </div>

            </div>
        </div>

      </div>
    </section>
  );
};