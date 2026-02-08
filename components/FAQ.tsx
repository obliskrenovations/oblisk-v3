import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const FAQ: React.FC = () => {
    const { t } = useLanguage();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        { q: t('faq.q1'), a: t('faq.a1') },
        { q: t('faq.q2'), a: t('faq.a2') },
        { q: t('faq.q3'), a: t('faq.a3') },
        { q: t('faq.q4'), a: t('faq.a4') },
        { q: t('faq.q5'), a: t('faq.a5') },
        { q: t('faq.q6'), a: t('faq.a6') }
    ];

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-24 bg-surface-light border-t border-gray-100">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">Help</span>
                    <h2 className="font-display text-4xl text-black">{t('faq.title')}</h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white border border-gray-100 rounded-sm overflow-hidden transition-all duration-300 hover:shadow-md">
                            <button
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                                onClick={() => toggleAccordion(index)}
                            >
                                <span className={`font-display text-lg ${openIndex === index ? 'text-accent-gold' : 'text-black'}`}>
                                    {faq.q}
                                </span>
                                <span className={`material-symbols-outlined transform transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-accent-gold' : 'text-gray-400'}`}>
                                    keyboard_arrow_down
                                </span>
                            </button>
                            <div
                                className={`transition-all duration-300 ease-in-out cursor-default overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="p-6 pt-0 text-gray-600 font-light leading-relaxed">
                                    {faq.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;