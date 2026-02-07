import React from 'react';
import { AIContent } from '../contexts/LanguageContext';

const Renovations: React.FC = () => {
    return (
        <section id="renovations" className="py-24 bg-surface-light relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative z-10">
                        <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block"><AIContent>Masterful Transformations</AIContent></span>
                        <h2 className="font-display text-4xl md:text-5xl text-black mb-6 leading-tight">
                            <AIContent>The Art of Renovation</AIContent>
                        </h2>
                        <div className="h-[2px] w-24 bg-black mb-8"></div>
                        <p className="text-gray-600 text-lg font-light leading-relaxed mb-6">
                            <AIContent>At Oblisk, we believe a renovation is more than just construction; it is the rebirth of a space. We specialize in taking tired, outdated properties and infusing them with modern luxury, while respecting their structural integrity and history.</AIContent>
                        </p>
                        <p className="text-gray-600 text-lg font-light leading-relaxed mb-8">
                            <AIContent>Whether it is a heritage listed building in Oxford or a modernist apartment in Barcelona, our approach is holistic. We combine architectural precision with interior design flair to create homes that are not only beautiful but increase significantly in value.</AIContent>
                        </p>
                        <ul className="space-y-4 mt-8">
                            {['Complete Property Overhaul', 'Heritage Restorations', 'Smart Home Integration', 'Sustainable Luxury'].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-sm uppercase tracking-widest font-medium text-black">
                                    <span className="w-2 h-2 bg-accent-gold rounded-full"></span>
                                    <AIContent>{item}</AIContent>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="relative">
                        <div className="aspect-[4/5] bg-gray-200 rounded-sm overflow-hidden shadow-2xl">
                            <img 
                                src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg" 
                                alt="Luxury Renovation" 
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                        </div>
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white p-8 shadow-xl hidden md:block">
                            <p className="font-serif italic text-3xl text-black leading-snug">
                                "<AIContent>We shape our buildings; thereafter they shape us.</AIContent>"
                            </p>
                            <p className="mt-4 text-xs uppercase tracking-widest text-accent-gold">Winston Churchill</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Renovations;