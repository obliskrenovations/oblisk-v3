import React from 'react';
import { AIContent } from '../contexts/LanguageContext';

const Services: React.FC = () => {
    return (
        <div id="services" className="bg-white">
            
            {/* Intro */}
            <section className="py-24 text-center max-w-4xl mx-auto px-6">
                <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block"><AIContent>Our Expertise</AIContent></span>
                <h2 className="font-display text-4xl md:text-5xl text-black mb-6"><AIContent>Bespoke Services</AIContent></h2>
                <p className="text-gray-600 font-light text-lg">
                    <AIContent>From concept to completion, we offer a comprehensive suite of services tailored to the most demanding standards.</AIContent>
                </p>
            </section>

            {/* Kitchens */}
            <section id="kitchens" className="py-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1">
                            <img src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisk_kitchen-cocina-after-despues.jpg" alt="Luxury Kitchen" className="w-full h-[500px] object-cover shadow-lg rounded-sm" />
                        </div>
                        <div className="order-1 md:order-2 md:pl-12">
                            <div className="mb-6">
                                <span className="material-symbols-outlined text-4xl text-accent-gold mb-4">countertops</span>
                                <h3 className="font-display text-3xl text-black mb-4"><AIContent>Luxury Kitchens</AIContent></h3>
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed mb-6">
                                <AIContent>The kitchen is the heart of the home. We design and install bespoke kitchens that blend functionality with breathtaking aesthetics. From Italian marble worktops to custom joinery and integrated smart appliances, every detail is considered.</AIContent>
                            </p>
                            <button className="text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-accent-gold hover:border-accent-gold transition-colors">
                                <AIContent>View Kitchen Projects</AIContent>
                            </button>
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
                                <h3 className="font-display text-3xl text-black mb-4"><AIContent>Spa Bathrooms</AIContent></h3>
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed mb-6">
                                <AIContent>Transform your bathroom into a private sanctuary. We specialize in high-end wet rooms, freestanding baths, and sensory lighting. Our team manages all plumbing and waterproofing to ensure a finish that is as durable as it is beautiful.</AIContent>
                            </p>
                            <button className="text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-accent-gold hover:border-accent-gold transition-colors">
                                <AIContent>View Bathroom Projects</AIContent>
                            </button>
                        </div>
                        <div>
                            <img src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-green.jpeg" alt="Luxury Bathroom" className="w-full h-[500px] object-cover shadow-lg rounded-sm" />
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
                                <h3 className="font-display text-3xl text-black mb-4"><AIContent>Structural & Extensions</AIContent></h3>
                            </div>
                            <p className="text-gray-600 font-light leading-relaxed mb-6">
                                <AIContent>Unlock the potential of your property with structural alterations. Whether it is removing load-bearing walls for open-plan living, loft conversions, or multi-story extensions, our structural engineers and builders execute complex projects with precision and safety.</AIContent>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* New Build */}
            <section id="new-build" className="py-20 bg-black text-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                         <div className="md:pr-12">
                            <div className="mb-6">
                                <span className="material-symbols-outlined text-4xl text-accent-gold mb-4">foundation</span>
                                <h3 className="font-display text-3xl text-white mb-4"><AIContent>New Build</AIContent></h3>
                            </div>
                            <p className="text-gray-400 font-light leading-relaxed mb-6">
                                <AIContent>For those who wish to start from a blank canvas, Oblisk offers complete new build services. We work with leading architects to bring your vision to life, managing the entire process from planning permission to the final handover of keys.</AIContent>
                            </p>
                        </div>
                        <div>
                            <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" alt="New Build Architecture" className="w-full h-[500px] object-cover shadow-lg rounded-sm opacity-80" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;