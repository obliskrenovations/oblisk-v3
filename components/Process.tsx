import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Process: React.FC = () => {
    const { t } = useLanguage();

    const steps = [
        {
            number: "01",
            title: t('process.step1'),
            desc: t('process.step1.desc'),
            icon: "visibility"
        },
        {
            number: "02",
            title: t('process.step2'),
            desc: t('process.step2.desc'),
            icon: "design_services"
        },
        {
            number: "03",
            title: t('process.step3'),
            desc: t('process.step3.desc'),
            icon: "construction"
        },
        {
            number: "04",
            title: t('process.step4'),
            desc: t('process.step4.desc'),
            icon: "verified"
        }
    ];

    return (
        <section id="process" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">{t('nav.about')}</span>
                    <h2 className="font-display text-4xl md:text-5xl text-black mb-6">{t('process.title')}</h2>
                    <p className="text-gray-600 font-light text-lg">
                        {t('process.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, idx) => (
                        <div key={idx} className="group p-8 border border-gray-100 hover:border-accent-gold/30 hover:shadow-xl transition-all duration-500 bg-surface-light hover:bg-white relative">
                            <div className="absolute top-0 right-0 p-4 opacity-10 font-display text-6xl text-gray-300 group-hover:text-accent-gold transition-colors">
                                {step.number}
                            </div>
                            <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-gold transition-colors">
                                <span className="material-symbols-outlined">{step.icon}</span>
                            </div>
                            <h3 className="font-display text-xl mb-4 text-black">{step.title}</h3>
                            <p className="text-sm font-light text-gray-600 leading-relaxed">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
