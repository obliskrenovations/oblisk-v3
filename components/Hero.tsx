import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
    h1?: string;
    subtitle?: string;
    cta?: string;
}

const Hero: React.FC<HeroProps> = ({
    h1,
    subtitle,
    cta
}) => {
    // We use the language context t() if props aren't provided, but usually they are passed from HomeXx.tsx.
    // However, HomeXx.tsx passes t('hero.title').

    return (
        <header id="hero" className="relative min-h-screen w-full flex flex-col pt-24 lg:pt-0 lg:flex-row bg-white">

            {/* Left Content - White Background */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-24 relative z-10 order-2 lg:order-1">
                <div className="max-w-xl text-left">
                    <span className="block text-accent-gold text-xs tracking-[0.3em] uppercase mb-6 animate-fade-in-up">
                        Est. 2026 • Barcelona & Oxford
                    </span>

                    <h1
                        className="font-display text-5xl md:text-6xl lg:text-7xl text-black font-normal mb-8 tracking-wide leading-[1.1] uppercase animate-fade-in-up delay-100"
                        dangerouslySetInnerHTML={{ __html: h1 || "" }}
                    />

                    <p className="text-gray-500 text-sm md:text-base tracking-[0.1em] font-light mb-10 max-w-md animate-fade-in-up delay-200 leading-relaxed">
                        {subtitle}
                    </p>

                    <div className="flex items-center gap-6 animate-fade-in-up delay-300">
                        <a href="#process" className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-medium text-white transition duration-300 ease-out bg-black rounded-sm hover:bg-accent-gold">
                            <span className="absolute flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full group-hover:translate-x-0 ease">
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </span>
                            <span className="absolute flex items-center justify-center w-full h-full text-xs tracking-[0.2em] uppercase transition-all duration-300 transform group-hover:translate-x-full ease">
                                {cta}
                            </span>
                            <span className="relative invisible text-xs tracking-[0.2em] uppercase">{cta}</span>
                        </a>

                        <a href="#portfolio" className="text-black text-xs uppercase tracking-[0.2em] border-b border-black pb-1 hover:text-accent-gold hover:border-accent-gold transition-colors">
                            View Portfolio
                        </a>
                    </div>
                </div>
            </div>

            {/* Right Content - Square/Portrait Media */}
            <div className="w-full lg:w-1/2 h-[60vh] lg:h-screen relative order-1 lg:order-2">
                <div className="absolute inset-4 lg:inset-8 lg:left-0 bg-gray-100 overflow-hidden">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover animate-scale-in"
                    >
                        <source src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/home-video.mp4" type="video/mp4" />
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnVJyug-8IVix-mrgUwCLtKL-iEG1OTppPlfgstf5B_gj8I4Y9hFTsmnUY060dkcSSgEH1JfMQXSXdbq4Gb6JNY8EFTWVv41HJd9cAmqEnng3SPUmtHgtl46f6KjwqLEP1VRvF71XX0OEHf-b-ld-HtZwjLfo_YzPkrh53MEqshApItG8-WKkSlO2KJNyvyKsnC3zs9N_9TcIxvYB9D5o-nI6E0t-vUVIT6u2UtsDYumQp2C2IADUIjqNjHgeR9yzlAwx9rB8MgxJW"
                            alt="Atmospheric luxury interior"
                            className="w-full h-full object-cover"
                        />
                    </video>
                    {/* Dark overlay for video if needed, but clean look is better for "square" feel */}
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>
            </div>

        </header>
    );
};

export default Hero;