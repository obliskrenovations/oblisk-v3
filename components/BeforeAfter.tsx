import React, { useState } from 'react';

const BeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMove = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section className="py-24 bg-white dark:bg-black transition-colors duration-300 border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-12">
         <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block animate-fade-in">Transformation</span>
         <h2 className="font-display text-3xl md:text-5xl text-black dark:text-white mb-4">Before & After</h2>
         <p className="text-gray-500 dark:text-gray-400 font-light max-w-2xl mx-auto">
            Experience the Oblisk difference. Slide to see how we transform dated spaces into modern masterpieces.
         </p>
      </div>

      <div className="relative w-full max-w-6xl mx-auto aspect-[4/3] md:aspect-[16/9] overflow-hidden group select-none rounded-sm shadow-2xl">
        {/* Background Image (AFTER) */}
        <img 
          src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisk_kitchen-cocina-after-despues.jpg" 
          alt="After Renovation" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Foreground Label (After) */}
        <div className="absolute top-6 right-6 z-10 bg-black/50 backdrop-blur-md px-4 py-2 text-white text-xs uppercase tracking-widest border border-white/20">
            After
        </div>

        {/* Foreground Image (BEFORE) - Clipped */}
        <img 
            src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisk-cocina-kitchen-before-antes.jpg" 
            alt="Before Renovation" 
            className="absolute inset-0 w-full h-full object-cover"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        />

        {/* Foreground Label (Before) */}
        <div 
            className="absolute top-6 left-6 z-10 bg-white/80 backdrop-blur-md text-black px-4 py-2 text-xs uppercase tracking-widest border border-black/10"
            style={{ opacity: sliderPosition > 10 ? 1 : 0, transition: 'opacity 0.3s' }}
        >
            Before
        </div>

        {/* Slider Input (Invisible Overlay) */}
        <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderPosition} 
            onChange={handleMove} 
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30" 
            aria-label="Comparison Slider"
        />
        
        {/* Visual Slider Handle */}
        <div 
            className="absolute top-0 bottom-0 w-[2px] bg-white cursor-ew-resize z-20 pointer-events-none shadow-[0_0_10px_rgba(0,0,0,0.5)]" 
            style={{ left: `${sliderPosition}%` }}
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-accent-gold rounded-full flex items-center justify-center shadow-lg border-2 border-white text-white">
                <span className="material-symbols-outlined text-lg">code</span> 
            </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;