import React from 'react';

const ukLocations = [
    "North Oxford", "Jericho", "Headington", "Summertown", "Burford", 
    "Cumnor", "Boars Hill", "Cotswolds", "Chipping Norton", "Oxford", 
    "Witney", "Kidlington", "Bicester", "Abingdon", 
    "Henley-on-Thames", "Wallingford", "Wantage", "Woodstock"
];

const spainLocations = [
    "Barcelona", "Tarragona", "Girona", "Sant Cugat", 
    "Castelldefels", "Esplugues", "Sitges", "Matadepera"
];

const AreasCovered: React.FC = () => {
    return (
        <section id="areas" className="py-24 bg-white dark:bg-black transition-colors duration-300 relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    
                    {/* Text Content */}
                    <div>
                        <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">Locations</span>
                        <h2 className="font-display text-3xl md:text-5xl text-black dark:text-white mb-8">Areas Covered</h2>
                        <p className="text-gray-600 dark:text-gray-300 font-light mb-12 leading-relaxed">
                            Based in the heart of Oxfordshire and Barcelona, Oblisk Property Renovations offers a wide range of property renovation services to towns and villages across the surrounding areas.
                        </p>

                        <div className="grid grid-cols-2 gap-12">
                            <div>
                                <h3 className="font-display text-xl text-black dark:text-white mb-6 border-b border-accent-gold pb-2 inline-block">United Kingdom</h3>
                                <ul className="space-y-2">
                                    {ukLocations.map((loc, idx) => (
                                        <li key={idx} className="text-sm text-gray-500 dark:text-gray-400 hover:text-accent-gold transition-colors flex items-center gap-2">
                                            <span className="w-1 h-1 bg-accent-gold rounded-full"></span>
                                            {loc}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-display text-xl text-black dark:text-white mb-6 border-b border-accent-gold pb-2 inline-block">Spain</h3>
                                <ul className="space-y-2">
                                    {spainLocations.map((loc, idx) => (
                                        <li key={idx} className="text-sm text-gray-500 dark:text-gray-400 hover:text-accent-gold transition-colors flex items-center gap-2">
                                            <span className="w-1 h-1 bg-accent-gold rounded-full"></span>
                                            {loc}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="mt-12 p-6 border border-accent-gold/30 bg-accent-gold/5">
                            <p className="text-sm font-light text-gray-600 dark:text-gray-300 italic">
                                "If you’d like to discuss your property renovation project with us, please don’t hesitate to get in touch at your earliest convenience. Our team is ready to offer personalised advice."
                            </p>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[600px] w-full bg-[#1a1a1a] relative overflow-hidden group rounded-sm shadow-2xl border border-white/10">
                        {/* Overlay to darken map for luxury feel */}
                        <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-t from-black via-transparent to-transparent opacity-50"></div>
                        
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2470.507421257467!2d-1.257726!3d51.752021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4876c6a9ef8c485b%3A0xd2ff1883a001afed!2sOxford%2C%20UK!5e0!3m2!1sen!2sus!4v1709900000000!5m2!1sen!2sus" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(85%)' }} 
                            allowFullScreen={true} 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            className="dark:invert-0 transition-all duration-700 hover:filter-none"
                            title="Oblisk Areas Covered"
                        ></iframe>

                        <div className="absolute bottom-8 left-8 z-20">
                             <div className="bg-white dark:bg-black p-4 shadow-lg border-l-4 border-accent-gold">
                                <h4 className="font-display text-lg text-black dark:text-white">International Reach</h4>
                                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Oxford • Barcelona</p>
                             </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AreasCovered;