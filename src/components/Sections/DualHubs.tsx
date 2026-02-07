import React from 'react';

export const DualHubs: React.FC = () => {
    return (
        <section id="expertise" className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-24">
                {/* Oxfordshire */}
                <article id="oxfordshire" className="group cursor-pointer">
                    <div className="overflow-hidden mb-8 aspect-[4/3] bg-[#f4f4f4]">
                        <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" alt="Luxury builders Oxfordshire" className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105 filter saturate-0 group-hover:saturate-100" />
                    </div>
                    <h2 className="font-serif text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#d4af37] transition-colors">Oxfordshire Heritage</h2>
                    <div className="w-12 h-0.5 bg-[#0f0f0f] mb-6 group-hover:bg-[#d4af37] transition-colors"></div>
                    <p className="text-[#333333]/80 leading-relaxed mb-4 font-light">
                        Specializing in Grade II listed renovations, Cotswold stone extensions, and contemporary barn conversions. We bring modern structural integrity to historic English charm.
                    </p>
                </article>

                {/* Barcelona */}
                <article id="barcelona" className="group cursor-pointer">
                    <div className="overflow-hidden mb-8 aspect-[4/3] bg-[#f4f4f4]">
                        <img src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" alt="Reformas integrales Barcelona" className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105 filter saturate-0 group-hover:saturate-100" />
                    </div>
                    <h2 className="font-serif text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#d4af37] transition-colors">Barcelona Modernism</h2>
                    <div className="w-12 h-0.5 bg-[#0f0f0f] mb-6 group-hover:bg-[#d4af37] transition-colors"></div>
                    <p className="text-[#333333]/80 leading-relaxed mb-4 font-light">
                        From Eixample apartments to Sarrià villas. We navigate local permits and architectural preservation to deliver international-standard interiors in the heart of Catalonia.
                    </p>
                </article>
            </div>
        </section>
    );
};
