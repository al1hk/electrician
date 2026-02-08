"use client"
import React from 'react';
import { Icons } from './Icons';

export const AboutUs: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-fixora-brown relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-white/5 -z-10 skew-x-12 translate-x-32"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Content */}
          <div className="relative">
            <div className="flex items-center gap-3 mb-8">
                <span className="w-12 h-[1px] bg-fixora-orange"></span>
                <span className="text-fixora-orange font-bold uppercase tracking-[0.2em] text-xs">Our Story</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-[0.95] tracking-tight">
              Driven by values, <br/>
              defined by <span className="italic text-fixora-green relative inline-block">
                quality
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-fixora-green/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </span>.
            </h2>

            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg font-light">
              Fixora was born from a simple belief: caring for your home shouldn't be a headache. Founded in 2015, we set out to change the fragmented home service industry into a seamless, premium experience that honors the sanctuary of your home.
            </p>

            <div className="flex flex-col gap-6 mb-10">
                <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-fixora-orange group-hover:text-white transition-colors duration-300 shrink-0 text-white">
                        <Icons.Check size={18} />
                    </div>
                    <div>
                        <h4 className="font-serif text-xl mb-1 text-white">Vetted Excellence</h4>
                        <p className="text-sm text-white/50 leading-relaxed max-w-xs">We accept less than 1% of applicants, ensuring only the most skilled artisans enter your home.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-fixora-orange group-hover:text-white transition-colors duration-300 shrink-0 text-white">
                        <Icons.Briefcase size={18} />
                    </div>
                    <div>
                        <h4 className="font-serif text-xl mb-1 text-white">Transparent Integrity</h4>
                        <p className="text-sm text-white/50 leading-relaxed max-w-xs">Upfront pricing and clear communication. No hidden fees, just honest work.</p>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                <div>
                    <div className="text-4xl font-serif font-bold text-white mb-1">10k+</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/40">Happy Homes</div>
                </div>
                <div>
                    <div className="text-4xl font-serif font-bold text-white mb-1">98%</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/40">Satisfaction</div>
                </div>
                <div>
                    <div className="text-4xl font-serif font-bold text-white mb-1">250+</div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/40">Expert Pros</div>
                </div>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="relative mt-12 lg:mt-0">
             {/* Main Image */}
             <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 ease-out border border-white/10">
                <div className="absolute inset-0 bg-fixora-brown/20 mix-blend-multiply pointer-events-none"></div>
                <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop" alt="Team Meeting" className="w-full h-[600px] object-cover" />
                
                {/* Floating Badge */}
                <div className="absolute bottom-8 left-8 right-8 bg-fixora-brown/95 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-white/20">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-fixora-dark">
                                <span className="font-serif italic text-xl">F</span>
                            </div>
                            <div className="text-white">
                                <p className="font-serif text-lg leading-none mb-1">The Fixora Standard</p>
                                <p className="text-xs text-white/50 uppercase tracking-wider">Est. 2015</p>
                            </div>
                        </div>
                        <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-fixora-orange hover:text-white hover:border-transparent transition-all">
                            <Icons.ArrowUpRight size={16} />
                        </button>
                    </div>
                </div>
             </div>

             {/* Background Decorative Image */}
             <div className="absolute top-10 -right-10 w-2/3 h-2/3 rounded-[2.5rem] overflow-hidden -z-0 opacity-40 grayscale brightness-75 border border-white/5">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=2940&auto=format&fit=crop" className="w-full h-full object-cover" alt="Interior" />
             </div>

             {/* Decorative Elements */}
             <div className="absolute -top-6 left-10 w-20 h-20 bg-fixora-orange/20 rounded-full blur-xl"></div>
             <div className="absolute bottom-20 -left-12 w-24 h-24 bg-fixora-green/20 rounded-full blur-xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};