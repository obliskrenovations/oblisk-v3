import React from 'react';
import SEO from '../../components/SEO';
import { HeroSection } from '../../components/Sections/HeroSection';
import { Lang } from '../../types';
import { INITIAL_CONTENT } from '../constants/defaultContent';

interface PageProps {
    lang: Lang;
}

const AdsLanding: React.FC<PageProps> = ({ lang }) => {
    const content = INITIAL_CONTENT[lang];
    const isES = lang === 'ES';

    return (
        <div className="min-h-screen bg-[#F9F8F6]">
            <SEO
                title={isES ? "Presupuesto para reforma integral en Barcelona" : "Get a Home Renovation Quote in Oxfordshire"}
                description={isES ? "En Oblisk Renovations realizamos reformas integrales para viviendas en Barcelona y alrededores." : "Oblisk Renovations delivers premium, fully managed home renovations across Oxfordshire."}
                canonical={`https://www.oblisk.us/${lang.toLowerCase()}/${isES ? 'reforma-integral-presupuesto' : 'home-renovation-quote'}`}
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />

            {/* Minimalist Header for Landing (Logo Only) */}
            <header className="absolute top-0 left-0 w-full z-50 p-8 flex justify-center md:justify-start">
                <img src={content.brand.logo} alt="Oblisk Logo" className="h-4 md:h-5 brightness-0 invert" />
            </header>

            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover brightness-[0.4]"
                        src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/home-video.mp4"
                    />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
                    <h1 className="serif-title text-4xl md:text-7xl mb-8 leading-tight">
                        {isES ? "Presupuesto para reforma integral en Barcelona" : "Get a Home Renovation Quote in Oxfordshire"}
                    </h1>
                    <p className="text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed opacity-90">
                        {isES
                            ? "En Oblisk Renovations realizamos reformas integrales para viviendas en Barcelona y alrededores. Gestionamos todo el proceso para que no tengas que preocuparte por nada."
                            : "Oblisk Renovations delivers premium, fully managed home renovations across Oxfordshire. Request a consultation and receive a clear renovation proposal."
                        }
                    </p>
                    <button className="bg-white text-charcoal px-12 py-5 text-xs font-bold tracking-[0.3em] uppercase transition-all hover:bg-oblisk hover:text-white">
                        {isES ? "SOLICITAR PRESUPUESTO" : "REQUEST A QUOTE"}
                    </button>

                    <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-60">
                        {["Premium Quality", "Project Management", "Fixed Timelines", "Detailed Quotes"].map(tag => (
                            <span key={tag} className="text-[10px] font-bold tracking-[0.2em] uppercase">{tag}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Simple Footer */}
            <footer className="py-12 bg-[#F9F8F6] text-center">
                <p className="text-[10px] tracking-widest text-gray-400 uppercase">
                    © 2024 OBLISK RENOVATIONS. {isES ? "Barcelona & Oxfordshire" : "Oxfordshire & Barcelona"}
                </p>
            </footer>
        </div>
    );
};

export default AdsLanding;
