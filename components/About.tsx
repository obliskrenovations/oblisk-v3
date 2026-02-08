import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center mb-16">
                    <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">{t('nav.about')}</span>
                    <h2 className="font-display text-4xl text-black">{t('brand.tagline2')}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-surface-light p-10 border border-gray-100 text-center group hover:bg-black hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-4xl mb-6 text-gray-400 group-hover:text-accent-gold">history_edu</span>
                        <h3 className="font-display text-xl mb-4">{t('locations.uk.title')}</h3>
                        <p className="text-sm font-light leading-relaxed opacity-80">
                            {t('locations.uk.desc')}
                        </p>
                    </div>
                    <div className="bg-surface-light p-10 border border-gray-100 text-center group hover:bg-black hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-4xl mb-6 text-gray-400 group-hover:text-accent-gold">groups</span>
                        <h3 className="font-display text-xl mb-4">{t('locations.spain.title')}</h3>
                        <p className="text-sm font-light leading-relaxed opacity-80">
                            {t('locations.spain.desc')}
                        </p>
                    </div>
                    <div className="bg-surface-light p-10 border border-gray-100 text-center group hover:bg-black hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-4xl mb-6 text-gray-400 group-hover:text-accent-gold">verified</span>
                        <h3 className="font-display text-xl mb-4">{t('promises.title')}</h3>
                        <p className="text-sm font-light leading-relaxed opacity-80">
                            {t('promises.journey.desc')}
                        </p>
                    </div>
                </div>

                <div className="mt-20 relative h-[500px] w-full overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop" alt="Oblisk Team Work" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center p-6">
                        <div>
                            <h3 className="text-white font-display text-3xl mb-4">{t('cta.title')}</h3>
                            <p className="text-white/80 font-light max-w-lg mx-auto mb-8">{t('cta.subtitle')}</p>
                            <a href="#contact" className="inline-block px-8 py-3 bg-white text-black text-xs uppercase tracking-widest hover:bg-accent-gold hover:text-white transition-colors duration-300">
                                {t('cta.button')}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;