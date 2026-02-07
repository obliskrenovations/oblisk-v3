import React from 'react';
import { AIContent } from '../contexts/LanguageContext';

const About: React.FC = () => {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="text-center mb-16">
                     <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block"><AIContent>Who We Are</AIContent></span>
                     <h2 className="font-display text-4xl text-black"><AIContent>The Oblisk Standard</AIContent></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-surface-light p-10 border border-gray-100 text-center group hover:bg-black hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-4xl mb-6 text-gray-400 group-hover:text-accent-gold">history_edu</span>
                        <h3 className="font-display text-xl mb-4"><AIContent>Our Story</AIContent></h3>
                        <p className="text-sm font-light leading-relaxed opacity-80">
                            <AIContent>Founded with a passion for architectural excellence, Oblisk began as a boutique firm in Oxford. Today, we operate internationally, bringing British craftsmanship to the Mediterranean coast.</AIContent>
                        </p>
                    </div>
                    <div className="bg-surface-light p-10 border border-gray-100 text-center group hover:bg-black hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-4xl mb-6 text-gray-400 group-hover:text-accent-gold">groups</span>
                        <h3 className="font-display text-xl mb-4"><AIContent>Our Team</AIContent></h3>
                        <p className="text-sm font-light leading-relaxed opacity-80">
                            <AIContent>We are a collective of architects, structural engineers, interior designers, and master tradespeople. We do not outsource your dream; we build it with our own hands.</AIContent>
                        </p>
                    </div>
                    <div className="bg-surface-light p-10 border border-gray-100 text-center group hover:bg-black hover:text-white transition-all duration-300">
                        <span className="material-symbols-outlined text-4xl mb-6 text-gray-400 group-hover:text-accent-gold">verified</span>
                        <h3 className="font-display text-xl mb-4"><AIContent>Our Promise</AIContent></h3>
                        <p className="text-sm font-light leading-relaxed opacity-80">
                            <AIContent>Transparency, timelines, and transcendence. We promise clear communication, adherence to schedules, and a final result that exceeds your highest expectations.</AIContent>
                        </p>
                    </div>
                </div>

                <div className="mt-20 relative h-[400px] w-full overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop" alt="Oblisk Team Work" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center p-6">
                        <div>
                             <h3 className="text-white font-display text-3xl mb-4"><AIContent>Ready to build your dream?</AIContent></h3>
                             <p className="text-white/80 font-light max-w-lg mx-auto mb-8"><AIContent>Join the hundreds of satisfied homeowners who have trusted Oblisk with their most valuable asset.</AIContent></p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;