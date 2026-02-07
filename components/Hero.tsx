import React from 'react';

interface HeroProps {
    h1?: string;
    subtitle?: string;
    cta?: string;
}

const Hero: React.FC<HeroProps> = ({ 
    h1 = "La Reforma Que<br/><span class='font-serif italic capitalize tracking-normal text-accent-cream'>Te Mereces</span>", 
    subtitle = "Reformas, Interiorismo y Arquitectura", 
    cta = "Discover"
}) => {
    return (
        <header id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 z-0">
                <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    className="w-full h-full object-cover animate-fade-in"
                >
                    <source src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/home-video.mp4" type="video/mp4" />
                    {/* Fallback image if video fails to load or on unsupported devices */}
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnVJyug-8IVix-mrgUwCLtKL-iEG1OTppPlfgstf5B_gj8I4Y9hFTsmnUY060dkcSSgEH1JfMQXSXdbq4Gb6JNY8EFTWVv41HJd9cAmqEnng3SPUmtHgtl46f6KjwqLEP1VRvF71XX0OEHf-b-ld-HtZwjLfo_YzPkrh53MEqshApItG8-WKkSlO2KJNyvyKsnC3zs9N_9TcIxvYB9D5o-nI6E0t-vUVIT6u2UtsDYumQp2C2IADUIjqNjHgeR9yzlAwx9rB8MgxJW" 
                        alt="Atmospheric luxury interior" 
                        className="w-full h-full object-cover"
                    />
                </video>
                <div className="absolute inset-0 bg-black/40"></div>
            </div>
            
            <div className="relative z-10 text-center px-4 max-w-6xl mx-auto flex flex-col items-center justify-center h-full pt-20">
                <h1 
                    className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-normal mb-8 tracking-widest leading-tight uppercase animate-fade-in-up drop-shadow-2xl"
                    dangerouslySetInnerHTML={{ __html: h1 }}
                />
                
                <p className="text-gray-200 text-sm md:text-base tracking-[0.3em] uppercase mb-16 font-light animate-fade-in-up delay-300">
                    {subtitle}
                </p>
                
                <a href="#portfolio" className="animate-fade-in-up delay-500 group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border border-white/50 rounded-sm hover:bg-white/10 hover:border-accent-gold hover:text-accent-gold">
                    <span className="absolute flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full group-hover:translate-x-0 ease">
                        <span className="material-symbols-outlined text-lg">arrow_downward</span>
                    </span>
                    <span className="absolute flex items-center justify-center w-full h-full text-xs tracking-[0.2em] uppercase transition-all duration-300 transform group-hover:translate-x-full ease">
                        {cta}
                    </span>
                    <span className="relative invisible text-xs tracking-[0.2em] uppercase">{cta}</span>
                </a>
            </div>
        </header>
    );
};

export default Hero;