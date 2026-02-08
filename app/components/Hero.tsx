"use client"
import React, { useEffect, useState, useRef } from 'react';
import { Icons } from './Icons';
export const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Particle Animation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Configuration
    const particleCount = 50; // Increased for more magic
    
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      growing: boolean;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = (Math.random() - 0.5) * 0.15; // Slower, more elegant
        this.vy = (Math.random() - 0.5) * 0.15;
        this.size = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.6;
        this.growing = Math.random() > 0.5;
        
        // Brand colors adapted for Dark Mode (Lighter/Golden)
        const colors = [
            '217, 93, 57',   // Fixora Orange
            '255, 215, 150', // Gold/Cream
            '255, 255, 255'  // White
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges gently or wrap
        if (this.x < 0) this.x = canvas!.width;
        if (this.x > canvas!.width) this.x = 0;
        if (this.y < 0) this.y = canvas!.height;
        if (this.y > canvas!.height) this.y = 0;

        // Twinkle effect
        if (this.growing) {
            this.alpha += 0.003;
            if (this.alpha >= 0.8) this.growing = false;
        } else {
            this.alpha -= 0.003;
            if (this.alpha <= 0.1) this.growing = true;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
        ctx.fill();
        
        // Glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(${this.color}, 0.6)`;
      }
    }

    const init = () => {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    };

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    };

    handleResize();
    animate();

    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative w-full min-h-[100dvh] flex items-center justify-center pt-32 pb-20 px-6 md:px-12 overflow-hidden bg-[#160F0D]">
      {/* Dynamic Background Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        
        {/* Canvas for Particles */}
        <canvas ref={canvasRef} className="absolute inset-0 z-10 opacity-80" />

        {/* Animated Blobs - Adapted for Dark Theme (Screen Blending) */}
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-[#2A1810] rounded-full blur-[120px] opacity-40 animate-blob mix-blend-screen"></div>
        <div 
            className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] bg-[#1F1410] rounded-full blur-[120px] opacity-40 animate-blob mix-blend-screen"
            style={{ animationDelay: '2s' }}
        ></div>
        <div 
            className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-fixora-orange/10 rounded-full blur-[100px] animate-blob mix-blend-screen"
            style={{ animationDelay: '4s' }}
        ></div>
        <div 
            className="absolute bottom-[20%] right-[30%] w-[400px] h-[400px] bg-[#3a251e]/20 rounded-full blur-[100px] animate-blob mix-blend-screen"
            style={{ animationDelay: '6s' }}
        ></div>
        
        {/* Grain Overlay - Subtle texture */}
        <div className="absolute inset-0 bg-grain opacity-20 mix-blend-overlay z-0"></div>
      </div>

      <div className="w-full max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-20">
        
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start relative z-20">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-8 shadow-sm animate-fade-in opacity-0" style={{animationDelay: '0.1s'}}>
                <div className="w-2 h-2 rounded-full bg-fixora-orange animate-pulse"></div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/80">#1 Home Service App</span>
            </div>

            {/* Heading */}
            <h1 className="text-[12vw] lg:text-[7rem] xl:text-[8rem] leading-[0.9] font-serif text-[#FBF9F4] mb-8 tracking-tighter animate-fade-in opacity-0" style={{animationDelay: '0.2s'}}>
                <span className="block relative">
                    Guarding
                    <Icons.Star className="absolute top-4 right-10 lg:right-32 w-8 h-8 lg:w-16 lg:h-16 text-fixora-orange animate-spin-slow drop-shadow-[0_0_15px_rgba(217,93,57,0.5)]" strokeWidth={1.5} />
                </span>
                <span className="block text-[#FBF9F4]/90 ml-1 lg:ml-20">your peace</span>
                <span className="block italic font-light text-fixora-orange ml-2 lg:ml-0 drop-shadow-md">
                    of mind.
                </span>
            </h1>

            {/* Description */}
            <p className="text-lg lg:text-xl text-white/60 max-w-xl mb-10 leading-relaxed animate-fade-in opacity-0 ml-1 lg:ml-20 font-light" style={{animationDelay: '0.3s'}}>
                Experience the new standard in home care. From minor repairs to major renovations, we bring expert craftsmanship to your doorstep.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-6 ml-1 lg:ml-20 animate-fade-in opacity-0" style={{animationDelay: '0.4s'}}>
                <button className="bg-[#FBF9F4] text-fixora-dark h-14 px-8 md:h-16 md:px-10 rounded-full font-medium text-lg flex items-center gap-3 hover:bg-fixora-orange hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(217,93,57,0.4)] group">
                    Book Service
                    <Icons.ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-4">
                        {[1,2,3].map(i => (
                            <div key={i} className="w-12 h-12 rounded-full border-2 border-[#160F0D] overflow-hidden">
                                <img src={`https://picsum.photos/100/100?random=${i+10}`} className="w-full h-full object-cover" alt="User" />
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col">
                        <div className="flex text-fixora-orange">
                            {[1,2,3,4,5].map(i => <Icons.Star key={i} size={14} fill="currentColor" />)}
                        </div>
                        <span className="text-sm font-bold text-white/80">4.9/5 Rating</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Content - Hero Image Composition */}
        <div className="lg:col-span-5 relative h-[500px] lg:h-[750px] flex items-center justify-center animate-fade-in opacity-0 mt-8 lg:mt-0" style={{animationDelay: '0.5s'}}>
            
            {/* Main Arch Image */}
            <div 
                className="relative z-10 w-full h-full rounded-t-[400px] rounded-b-[40px] overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-[1.01] ring-1 ring-white/10"
                style={{ transform: `translateY(${scrollY * 0.05}px)` }}
            >
                 <img 
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2800&auto=format&fit=crop" 
                    alt="Interior" 
                    className="w-full h-full object-cover brightness-[0.85] hover:brightness-100 transition-all duration-700"
                />
                
                {/* Gradient Overlay for integration */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#160F0D] via-transparent to-transparent opacity-60"></div>
                
                {/* Inner Glow */}
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] pointer-events-none"></div>
            </div>

            {/* Floating Card - Service */}
            <div className="absolute bottom-24 -left-6 md:-left-12 z-20 bg-white/10 backdrop-blur-md p-5 rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.2)] max-w-xs animate-float border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/5">
                        <Icons.Wrench className="text-fixora-orange" size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-white">Plumbing Fix</h4>
                        <p className="text-xs text-white/50">Arriving in 15 mins</p>
                    </div>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-fixora-green w-[70%] h-full rounded-full shadow-[0_0_10px_rgba(45,156,101,0.5)]"></div>
                </div>
            </div>

             {/* Floating Card - Quality */}
             <div className="absolute top-24 -right-4 md:-right-8 z-20 bg-[#1F1410]/90 backdrop-blur-md text-white p-6 rounded-3xl shadow-xl animate-float-delayed max-w-[180px] border border-white/10 ring-1 ring-fixora-orange/20">
                <div className="text-4xl font-serif mb-2 text-fixora-orange drop-shadow-sm">100%</div>
                <p className="text-sm opacity-80 leading-tight">Satisfaction Guarantee or money back.</p>
            </div>

             {/* Background Circle Line */}
             <div className="absolute top-8 right-0 w-[90%] h-[95%] rounded-t-[400px] rounded-b-[40px] border border-white/5 -z-0 translate-x-6 translate-y-6"></div>
        </div>
      </div>
    </section>
  );
};