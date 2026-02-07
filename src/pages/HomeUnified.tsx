import React from 'react';
import { Helmet } from 'react-helmet-async';

interface Props {
    lang?: 'EN' | 'ES' | 'CA';
    isEditable?: boolean;
}

const HomeUnified: React.FC<Props> = ({ lang = 'EN' }) => {
    // Content structure ported from Vanilla build
    return (
        <div className="bg-[#f4f4f4] text-[#333333] font-sans selection:bg-[#d4af37] selection:text-white">
            <Helmet>
                <title>Oblisk Renovations | Luxury Builders Oxfordshire & Barcelona</title>
                <meta name="description" content="Bespoke architectural transformations for heritage estates in Oxfordshire and modern residences in Barcelona. Market-leading renovation authority." />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.oblisk.us/" />
                <meta property="og:title" content="Oblisk Renovations | Luxury Builders Oxfordshire & Barcelona" />
                <meta property="og:description" content="Bespoke architectural transformations for heritage estates in Oxfordshire and modern residences in Barcelona." />
                <meta property="og:image" content="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" />

                {/* Preload */}
                <link rel="preload" as="image" href="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80" />

                {/* JSON-LD Schema */}
                <script type="application/ld+json">
                    {`
                    [
                      {
                        "@context": "https://schema.org",
                        "@type": "GeneralContractor",
                        "name": "Oblisk Renovations",
                        "url": "https://www.oblisk.us",
                        "logo": "https://www.oblisk.us/logo.png",
                        "description": "Bespoke architectural transformations for heritage estates in Oxfordshire and modern residences in Barcelona.",
                        "areaServed": [
                            { "@type": "Place", "name": "Oxfordshire", "address": { "@type": "PostalAddress", "addressRegion": "Oxfordshire", "addressCountry": "UK" } },
                            { "@type": "Place", "name": "Barcelona", "address": { "@type": "PostalAddress", "addressLocality": "Barcelona", "addressCountry": "ES" } }
                        ],
                        "sameAs": ["https://instagram.com/ObliskRenovations"]
                      },
                      {
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                          {
                            "@type": "Question",
                            "name": "Do you handle planning permissions in both the UK and Spain?",
                            "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Yes. In Oxfordshire, we specialize in Grade II listed building consents and AONB regulations. In Barcelona, we manage all 'licencias de obras' (major and minor) including heritage preservation requirements for Eixample properties."
                            }
                          },
                          {
                            "@type": "Question",
                            "name": "What is the typical budget for an Oblisk renovation?",
                            "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Our projects typically range from £50k to £500k+, depending on complexity and materials. We provide a fully itemized fixed-price specification before construction begins to ensure transparency."
                            }
                          },
                          {
                            "@type": "Question",
                            "name": "Do you provide architectural services?",
                            "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "We offer a complete design-build service ('The Blueprint' phase). We can either work with your existing architect or provide our own in-house architectural planning and structural engineering teams."
                            }
                          }
                        ]
                      }
                    ]
                    `}
                </script>
            </Helmet>

            {/* Navbar Placeholder (Managed by Layout/App or simulated here if needed, but standard App.tsx routes usually have a persistent nav. 
                Wait, looking at App.tsx, there isn't a persistent Layout component wrapping Routes. 
                The Vanilla one had the header. Let's include the header content here or assume standard nav from original design.
                Original Home.tsx likely had a Navigation component. Let's stick to the content structure mostly.
                Actually, the instruction is "New content structure". 
            */}

            {/* Header / Navigation (Ported logic) */}
            <header className="fixed w-full z-50 transition-all duration-500 py-6 mix-blend-difference text-white" id="main-header">
                <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
                    <a href="#" className="font-serif text-2xl md:text-3xl tracking-[2px] z-50 relative">OBLISK</a>

                    <nav className="hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-widest">
                        <a href="#projects" className="hover:text-[#d4af37] transition-colors">Projects</a>
                        <a href="#expertise" className="hover:text-[#d4af37] transition-colors">Expertise</a>
                        <a href="#barcelona" className="hover:text-[#d4af37] transition-colors">Barcelona</a>
                        <a href="#oxfordshire" className="hover:text-[#d4af37] transition-colors">Oxfordshire</a>
                        <a href="#process" className="hover:text-[#d4af37] transition-colors">The Process</a>
                        <a href="#investment" className="hover:text-[#d4af37] transition-colors">Investment</a>
                        <a href="#contact" className="hover:text-[#d4af37] transition-colors">Contact</a>
                    </nav>

                    <a href="#contact" className="hidden md:inline-block bg-white text-black text-xs font-bold uppercase tracking-widest px-8 py-3 hover:bg-[#d4af37] hover:text-white transition-colors">
                        Request Consultation
                    </a>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gray-200">
                    <div className="absolute inset-0 bg-cover bg-center opacity-80" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&q=80')" }}></div>
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>

                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
                    <h1 className="font-serif text-5xl md:text-7xl text-[#0f0f0f] mb-6 leading-tight">
                        The Art of Renovation.<br />
                        <span className="italic text-4xl md:text-6xl text-white drop-shadow-md">Transcending Borders.</span>
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto drop-shadow-sm">
                        Bespoke architectural transformations for heritage estates in Oxfordshire and modern residences in Barcelona.
                    </p>
                </div>

                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                </div>
            </section>

            {/* Location Hubs */}
            <section id="expertise" className="py-24 px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-24">
                    {/* Oxfordshire */}
                    <article id="oxfordshire" className="group cursor-pointer">
                        <div className="overflow-hidden mb-8 aspect-[4/3] bg-gray-100">
                            <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" alt="Luxury builders Oxfordshire" className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105 filter saturate-0 group-hover:saturate-100" />
                        </div>
                        <h2 className="font-serif text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#d4af37] transition-colors">Oxfordshire Heritage</h2>
                        <div className="w-12 h-0.5 bg-[#0f0f0f] mb-6 group-hover:bg-[#d4af37] transition-colors"></div>
                        <p className="text-[#333333]/80 leading-relaxed mb-4">
                            Specializing in Grade II listed renovations, Cotswold stone extensions, and contemporary barn conversions. We bring modern structural integrity to historic English charm.
                        </p>
                    </article>

                    {/* Barcelona */}
                    <article id="barcelona" className="group cursor-pointer">
                        <div className="overflow-hidden mb-8 aspect-[4/3] bg-gray-100">
                            <img src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" alt="Reformas integrales Barcelona" className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105 filter saturate-0 group-hover:saturate-100" />
                        </div>
                        <h2 className="font-serif text-3xl text-[#0f0f0f] mb-4 group-hover:text-[#d4af37] transition-colors">Barcelona Modernism</h2>
                        <div className="w-12 h-0.5 bg-[#0f0f0f] mb-6 group-hover:bg-[#d4af37] transition-colors"></div>
                        <p className="text-[#333333]/80 leading-relaxed mb-4">
                            From Eixample apartments to Sarrià villas. We navigate local permits and architectural preservation to deliver international-standard interiors in the heart of Catalonia.
                        </p>
                    </article>
                </div>
            </section>

            {/* The Process */}
            <section id="process" className="py-24 px-6 md:px-12 bg-[#f4f4f4]">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Methodology</span>
                        <h2 className="font-serif text-4xl md:text-5xl text-[#0f0f0f]">The Process</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "The Vision.", desc: "Consultation & Feasibility." },
                            { step: "02", title: "The Blueprint.", desc: "Architectural Planning & Permits." },
                            { step: "03", title: "The Craft.", desc: "Construction & Project Management." },
                            { step: "04", title: "The Handover.", desc: "Snagging & White Glove Delivery." }
                        ].map((item, i) => (
                            <div key={i} className="relative pl-8 md:pl-0 md:pt-8 border-l md:border-l-0 md:border-t border-gray-300">
                                <div className="absolute -left-[5px] top-0 md:left-0 md:-top-[5px] w-2.5 h-2.5 bg-[#0f0f0f] rounded-full"></div>
                                <span className="text-4xl text-gray-200 font-serif absolute right-4 top-4 md:right-auto md:bottom-auto">{item.step}</span>
                                <h3 className="font-serif text-xl text-[#0f0f0f] mb-2">{item.title}</h3>
                                <p className="text-sm text-[#333333]/70">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Investment */}
            <section id="investment" className="py-24 px-6 md:px-12 bg-[#0f0f0f] text-white text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="font-serif text-4xl md:text-5xl mb-8">A Transparent Investment.</h2>
                    <p className="text-white/70 text-lg leading-relaxed mb-12 font-light">
                        True luxury is the absence of surprise. We provide detailed, itemized specifications before a single hammer is lifted. Our projects typically range from £50k to £500k+, tailored to the finest materials and craftsmanship.
                    </p>
                    <a href="#contact" className="inline-block border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-10 py-4 hover:bg-white hover:text-[#0f0f0f] transition-all">
                        Download our 2025 Client Guide
                    </a>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="py-24 px-6 md:px-12 bg-[#f4f4f4] border-b border-gray-200">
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
        </div>
    );
};

export default HomeUnified;
