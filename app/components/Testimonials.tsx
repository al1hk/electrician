"use client"
import React, { useRef } from 'react';
import { Icons } from './Icons';

export const Testimonials: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      text: "Fixora transformed our chaotic renovation into a seamless dream. The attention to detail was unlike anything I've seen before.",
      author: "Elena Rodriguez",
      role: "Interior Designer",
      location: "Beverly Hills",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
      text: "Finally, a home service that actually shows up on time. The subscription model makes maintaining my property completely effortless.",
      author: "Marcus Chen",
      role: "Tech Executive",
      location: "San Francisco",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
      text: "The craftsmanship is simply beautiful. They didn't just fix the issue; they improved the entire space. Highly recommended.",
      author: "Sarah Jenkins",
      role: "Homeowner",
      location: "Austin",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
    },
    {
      text: "I manage three properties and Fixora handles them all. Their vetting process gives me total peace of mind.",
      author: "David Miller",
      role: "Property Manager",
      location: "New York",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="bg-fixora-brown py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-5 pointer-events-none"></div>
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-fixora-orange/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-[1px] bg-white"></span>
                <span className="text-white font-bold uppercase tracking-[0.2em] text-xs">Testimonials</span>
            </div>
             <h2 className="text-5xl md:text-7xl font-serif text-white leading-[0.95]">
               Loved by homeowners, <br/>
               <span className="text-fixora-orange italic">trusted</span> by experts.
             </h2>
           </div>

           <div className="flex gap-4">
              <button 
                onClick={() => scroll('left')}
                className="w-14 h-14 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-fixora-brown transition-all hover:scale-110 active:scale-95"
              >
                 <Icons.MoveRight className="rotate-180" size={20} />
              </button>
              <button 
                 onClick={() => scroll('right')}
                 className="w-14 h-14 rounded-full bg-fixora-orange text-white flex items-center justify-center hover:bg-white hover:text-fixora-brown transition-all hover:scale-110 active:scale-95 shadow-xl"
              >
                 <Icons.MoveRight size={20} />
              </button>
           </div>
        </div>

        {/* Scroll Container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-12 -mx-6 px-6 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {reviews.map((review, idx) => (
             <div 
               key={idx} 
               className="min-w-[350px] md:min-w-[450px] bg-white/5 backdrop-blur-sm p-10 rounded-[2.5rem] snap-center hover:-translate-y-2 transition-transform duration-500 group border border-white/10 hover:border-fixora-orange/30 shadow-sm hover:shadow-2xl flex flex-col justify-between h-[450px]"
             >
                <div>
                  <div className="mb-8">
                     <Icons.Quote className="text-fixora-orange fill-fixora-orange/10 w-12 h-12" />
                  </div>
                  <div className="flex gap-1 mb-6 text-fixora-orange">
                      {[...Array(review.rating)].map((_, i) => (
                          <Icons.Star key={i} size={16} fill="currentColor" />
                      ))}
                  </div>
                  <p className="text-xl md:text-2xl font-serif leading-relaxed text-white mb-6">
                    "{review.text}"
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-8 border-t border-white/10 mt-auto">
                   <img src={review.image} alt={review.author} className="w-14 h-14 rounded-full object-cover border-2 border-white/20 shadow-md" />
                   <div>
                      <h4 className="font-bold text-white text-lg leading-none mb-1">{review.author}</h4>
                      <p className="text-xs text-white/50 uppercase tracking-wider">{review.role} • {review.location}</p>
                   </div>
                </div>
             </div>
          ))}
          
          {/* CTA Card */}
          <div className="min-w-[350px] md:min-w-[450px] bg-fixora-orange p-10 rounded-[2.5rem] snap-center flex flex-col justify-center items-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-150 transition-transform duration-700 rounded-full blur-3xl"></div>
              <h3 className="text-4xl font-serif text-white mb-6 relative z-10">Join 10,000+ <br/> Happy Homes</h3>
              <button className="bg-white text-fixora-brown px-8 py-4 rounded-full font-bold hover:bg-fixora-brown hover:text-white transition-all hover:scale-105 shadow-xl relative z-10 flex items-center gap-2">
                 See All Reviews <Icons.ArrowUpRight size={16} />
              </button>
          </div>

        </div>

      </div>
    </section>
  );
};