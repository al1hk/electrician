"use client"
import React, { useState } from 'react';
import { Icons } from './Icons';

export const ProfessionalCare: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do you vet your professionals?",
      a: "Every Fixora pro undergoes a rigorous 7-step background check, skill assessment, and in-person interview. We only hire the top 1% of applicants to ensure your home is in safe hands. Our vetting process includes criminal history checks, reference verification, and practical skills testing to guarantee excellence."
    },
    {
      q: "What areas do you currently cover?",
      a: "We currently serve the greater metropolitan area and surrounding suburbs within a 50-mile radius. We are rapidly expanding our network to include more regions. Check our Service Areas page for a detailed interactive map to see if your neighborhood is covered."
    },
    {
      q: "Is there a warranty on repairs?",
      a: "Absolutely. All our workmanship is backed by a 12-month worry-free guarantee. If the issue returns within a year due to our work, so do we—at no cost to you. We stand behind our quality and want you to have complete peace of mind."
    },
    {
      q: "How does the pricing work?",
      a: "We believe in transparent, upfront pricing. You'll receive a detailed quote before any work begins, with no hidden fees or surprise charges. Our hourly rates are competitive, and we offer flat-rate packages for common standard services."
    }
  ];

  return (
    <section className="bg-fixora-brown text-white py-32 px-6 md:px-12 relative overflow-hidden bg-grain">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-fixora-green/10 blur-[100px] rounded-full pointer-events-none mix-blend-screen"></div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        
        {/* Left Image */}
        <div className="relative group">
          <div className="rounded-t-full rounded-b-[200px] overflow-hidden h-[600px] w-full relative border-[8px] border-white/5 shadow-2xl">
             <img src="https://images.unsplash.com/photo-1603712725038-e9334ae8f39f?q=80&w=2940&auto=format&fit=crop" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000" alt="Painter" />
             
             {/* Floating Elements */}
             <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-[#FDFBF7] text-fixora-brown px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl">
                Helping People
             </div>

             <div className="absolute bottom-12 left-12 right-12 bg-fixora-brown/80 backdrop-blur-md p-8 rounded-[2rem] flex items-center justify-between border border-white/10 group-hover:bg-fixora-brown/95 transition-colors">
                <div className="flex items-center gap-4">
                   <div className="bg-fixora-orange w-14 h-14 rounded-full flex items-center justify-center mb-0 shadow-lg shadow-fixora-orange/40">
                      <Icons.Wrench className="text-white" size={24} />
                   </div>
                   <p className="font-medium text-lg leading-tight">Contact Our <br/> <span className="opacity-70 text-sm">Specialists Today</span></p>
                </div>
                <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <Icons.ArrowUpRight size={16} className="text-fixora-brown" />
                </button>
             </div>
          </div>
          
          {/* Decorative Rotating Sticker */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-fixora-green rounded-full flex items-center justify-center animate-spin-slow border-4 border-fixora-brown">
             <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                 <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                 <text className="text-[11px] font-bold uppercase tracking-widest fill-white">
                     <textPath href="#curve" startOffset="0%">
                         100% Satisfaction • 100% Satisfaction •
                     </textPath>
                 </text>
             </svg>
             <Icons.Check size={32} className="text-white absolute" />
          </div>
        </div>

        {/* Right Content - FAQ */}
        <div>
           <div className="flex justify-end mb-12">
               <div className="bg-fixora-green/20 p-3 rounded-full">
                   <div className="bg-fixora-green w-12 h-12 rounded-full flex items-center justify-center">
                      <Icons.Wrench className="text-white" size={22} />
                   </div>
               </div>
           </div>

           <h2 className="text-6xl md:text-8xl font-serif mb-6 text-right leading-[0.9]">
             Professional care <br /> for your home
           </h2>
           <p className="text-right text-base opacity-60 mb-16 max-w-md ml-auto font-light">
             Common questions about our premium services and how we handle your home with care.
           </p>

           <div className="space-y-4">
              {faqs.map((faq, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className={`border-b border-white/10 transition-colors duration-300 ${openIndex === idx ? 'bg-white/5 rounded-2xl border-transparent' : 'hover:bg-white/5 rounded-xl'}`}
                  >
                     <div className="flex justify-between items-center p-6 cursor-pointer group select-none">
                        <span className={`text-xl font-serif transition-colors duration-300 ${openIndex === idx ? 'text-fixora-orange' : 'text-white group-hover:text-fixora-orange'}`}>
                           {faq.q}
                        </span>
                        <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${openIndex === idx ? 'bg-fixora-orange rotate-45' : 'bg-fixora-green group-hover:bg-white'}`}>
                           <Icons.Plus size={18} className={`transition-colors ${openIndex === idx ? 'text-white' : 'text-white group-hover:text-fixora-brown'}`} />
                        </button>
                     </div>
                     
                     {/* CSS Grid Row Transition - Lag Free */}
                     <div className="accordion-grid" aria-expanded={openIndex === idx}>
                        <div className="overflow-hidden">
                           <div className="px-6 pb-8 text-white/60 text-sm leading-relaxed max-w-[90%]">
                              {faq.a}
                           </div>
                        </div>
                     </div>

                  </div>
              ))}
           </div>
        </div>

      </div>
    </section>
  );
};