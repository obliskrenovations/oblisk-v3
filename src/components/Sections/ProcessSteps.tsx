import React from 'react';

export const ProcessSteps: React.FC = () => {
    const steps = [
        { step: "01", title: "The Vision.", desc: "Consultation & Feasibility." },
        { step: "02", title: "The Blueprint.", desc: "Architectural Planning & Permits." },
        { step: "03", title: "The Craft.", desc: "Construction & Project Management." },
        { step: "04", title: "The Handover.", desc: "Snagging & White Glove Delivery." }
    ];

    return (
        <section id="process" className="py-24 px-6 md:px-12 bg-[#f9f8f6]">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Methodology</span>
                    <h2 className="font-serif text-4xl md:text-5xl text-[#0f0f0f]">The Process</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((item, i) => (
                        <div key={i} className="relative pl-8 md:pl-0 md:pt-8 border-l md:border-l-0 md:border-t border-gray-300">
                            <div className="absolute -left-[5px] top-0 md:left-0 md:-top-[5px] w-2.5 h-2.5 bg-[#0f0f0f] rounded-full"></div>
                            <span className="text-4xl text-gray-200 font-serif absolute right-4 top-4 md:right-auto md:bottom-auto">{item.step}</span>
                            <h3 className="font-serif text-xl text-[#0f0f0f] mb-2">{item.title}</h3>
                            <p className="text-sm text-[#333333]/70 font-light">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
