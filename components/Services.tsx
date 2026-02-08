import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div id="services" className="bg-white">

            {/* Intro */}
            <section className="py-24 text-center max-w-4xl mx-auto px-6">
                <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">{t('nav.services')}</span>
                <h2 className="font-display text-4xl md:text-5xl text-black mb-6">{t('services.kitchens.title')}</h2>
                <p className="text-gray-600 font-light text-lg">
                    {t('services.kitchens.intro')}
                </p>
            </section>

            {/* Kitchens */}
            <section id="kitchens" className="py-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <img src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisk_kitchen-cocina-after-despues.jpg" alt="Luxury Kitchen" className="w-full h-[600px] object-cover shadow-lg rounded-sm" />
                        </div>
                        <div className="order-1 md:order-2 md:pl-12">
                            <div className="mb-6">
                                <span className="material-symbols-outlined text-4xl text-accent-gold mb-4">countertops</span>
                                <h3 className="font-display text-3xl text-black mb-4">{t('nav.kitchens')}</h3>
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed mb-6">
                                {t('services.materials.intro')}
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex flex-col">
                                    <strong className="text-sm uppercase tracking-widest mb-1">{t('services.materials.quartzite')}</strong>
                                    <span className="text-gray-500 font-light text-sm">{t('services.materials.quartzite.desc')}</span>
                                </li>
                                <li className="flex flex-col">
                                    <strong className="text-sm uppercase tracking-widest mb-1">{t('services.materials.oak')}</strong>
                                    <span className="text-gray-500 font-light text-sm">{t('services.materials.oak.desc')}</span>
                                </li>
                            </ul>
                            <div className="mt-8 pt-8 border-t border-gray-100">
                                <h4 className="text-xs uppercase tracking-widest text-accent-gold mb-4">{t('services.features.title')}</h4>
                                <p className="text-gray-600 font-light text-sm">{t('services.features.storage.desc')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bathrooms */}
            <section id="bathrooms" className="py-20 bg-surface-light">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="md:pr-12">
                            <div className="mb-6">
                                <span className="material-symbols-outlined text-4xl text-accent-gold mb-4">bathtub</span>
                                <h3 className="font-display text-3xl text-black mb-4">{t('nav.bathrooms')}</h3>
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed mb-6">
                                {t('services.features.lighting.desc')}
                            </p>
                            <ul className="space-y-4 mt-8">
                                <li className="flex items-center gap-3 text-sm uppercase tracking-widest font-medium text-black">
                                    <span className="w-2 h-2 bg-accent-gold rounded-full"></span>
                                    {t('services.materials.concrete')}
                                </li>
                                <li className="flex items-center gap-3 text-sm uppercase tracking-widest font-medium text-black">
                                    <span className="w-2 h-2 bg-accent-gold rounded-full"></span>
                                    {t('services.features.lighting')}
                                </li>
                            </ul>
                        </div>
                        <div>
                            <img src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-green.jpeg" alt="Luxury Bathroom" className="w-full h-[600px] object-cover shadow-lg rounded-sm" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Structural */}
            <section id="structural" className="py-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop" alt="Structural Work" className="w-full h-[500px] object-cover shadow-lg rounded-sm grayscale hover:grayscale-0 transition-all duration-500" />
                        </div>
                        <div className="order-1 md:order-2 md:pl-12">
                            <div className="mb-6">
                                <span className="material-symbols-outlined text-4xl text-accent-gold mb-4">engineering</span>
                                <h3 className="font-display text-3xl text-black mb-4">{t('nav.structural')}</h3>
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed mb-6">
                                {t('services.features.fluidity.desc')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;