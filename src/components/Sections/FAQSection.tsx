import React from 'react';

export const FAQSection: React.FC = () => {
    return (
        <section id="faq" className="py-24 px-6 md:px-12 bg-[#f4f4f4] border-t border-gray-200">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-[#0f0f0f]/40 text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Expert Insights</span>
                    <h2 className="font-serif text-3xl md:text-4xl text-[#0f0f0f]">Common Questions</h2>
                </div>

                <div className="space-y-8">
                    <div className="group">
                        <h3 className="font-serif text-xl text-[#0f0f0f] mb-2 cursor-pointer group-hover:text-[#d4af37] transition-colors">Do you handle planning permissions in both the UK and Spain?</h3>
                        <div className="w-full h-px bg-gray-200 mb-4"></div>
                        <p className="text-sm text-[#333333]/70 leading-relaxed font-light">
                            Yes. In Oxfordshire, we specialize in <strong className="text-[#0f0f0f] font-medium">Grade II listed building consents</strong> and AONB regulations. In Barcelona, we manage all <em>licencias de obras</em> (major and minor) including heritage preservation requirements for Eixample properties.
                        </p>
                    </div>
                    <div className="group">
                        <h3 className="font-serif text-xl text-[#0f0f0f] mb-2 cursor-pointer group-hover:text-[#d4af37] transition-colors">What is the typical budget for an Oblisk renovation?</h3>
                        <div className="w-full h-px bg-gray-200 mb-4"></div>
                        <p className="text-sm text-[#333333]/70 leading-relaxed font-light">
                            Our projects typically range from <strong>£50k to £500k+</strong>, depending on complexity and materials. We provide a fully itemized fixed-price specification before construction begins to ensure transparency.
                        </p>
                    </div>
                    <div className="group">
                        <h3 className="font-serif text-xl text-[#0f0f0f] mb-2 cursor-pointer group-hover:text-[#d4af37] transition-colors">Do you provide architectural services?</h3>
                        <div className="w-full h-px bg-gray-200 mb-4"></div>
                        <p className="text-sm text-[#333333]/70 leading-relaxed font-light">
                            We offer a complete design-build service ('The Blueprint' phase). We can either work with your existing architect or provide our own in-house architectural planning and structural engineering teams.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
