import React from 'react';
import { useParams } from 'react-router-dom';
import { Lang } from '../../types';
import { INITIAL_CONTENT } from '../constants/defaultContent';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { HeroSection } from '../../components/Sections/HeroSection';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider';
import { InstagramGrid } from '../../components/InstagramGrid';
import { ConsultationCTA } from '../../components/ConsultationCTA';

interface LocationPageProps {
    location: 'barcelona' | 'oxfordshire';
    isEditable?: boolean;
}

const LocationPage: React.FC<LocationPageProps> = ({ location, isEditable = false }) => {
    // For now we use EN/ES mapping but we can expand this
    const lang: Lang = location === 'barcelona' ? 'ES' : 'EN';
    const content = INITIAL_CONTENT[lang];

    const title = location === 'barcelona'
        ? "Luxury Home Renovations Barcelona | Oblisk"
        : "Premium Property Extensions Oxfordshire | Oblisk";

    const description = location === 'barcelona'
        ? "Bespoke high-end renovations for expats and luxury residences in Barcelona. Architectural excellence meeting modern luxury."
        : "Heritage restorations and premium property extensions in Oxfordshire. Cotswold stone specialists and expert project management.";

    const schema = {
        "@context": "https://schema.org",
        "@type": "HomeAndConstructionBusiness",
        "name": `Oblisk Renovations - ${location === 'barcelona' ? 'Barcelona' : 'Oxfordshire'}`,
        "description": description,
        "url": `https://www.oblisk.us/${location}`,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": location === 'barcelona' ? "Barcelona" : "Oxfordshire",
            "addressCountry": location === 'barcelona' ? "ES" : "GB"
        }
    };

    return (
        <Layout
            lang={lang}
            onLangSwitch={() => { }}
            content={content}
            isEditable={isEditable}
        >
            <SEO
                title={title}
                description={description}
                canonical={`https://www.oblisk.us/${location}`}
            />
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>

            <HeroSection
                title={location === 'barcelona' ? "ELEVATING THE STANDARD OF LIVING. BESPOKE RENOVATIONS IN BARCELONA." : "ELEVATING THE STANDARD OF LIVING. BESPOKE RENOVATIONS IN OXFORDSHIRE."}
                subtitle="Where architectural heritage meets modern luxury. We manage the complexity; you enjoy the transformation."
                bgImage={content.hero.bgImage}
                isEditable={isEditable}
                onUpdate={() => { }}
                onImageUpdate={() => { }}
            />

            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl serif-title mb-8 text-obsidian">
                            {location === 'barcelona' ? "Renovating for Expats in Barcelona" : "Modernizing Heritage Estates in Oxfordshire"}
                        </h2>
                        <div className="prose prose-lg text-charcoal/80 space-y-6">
                            {location === 'barcelona' ? (
                                <>
                                    <p>Navigating local permits and the complexities of Catalan construction requires an expert hand. We specialize in high-end apartment remodeling, preserving the soul of Barcelona's Eixample district while integrating state-of-the-art technology. Our collaborative approach ensures that your vision is realized with precision and respect for the architectural site.</p>
                                    <p>From the initial design to the final handover, our team of British-trained project managers ensures that every detail meets a unified standard of excellence. We bridge the gap between local craftsmanship and international luxury standards, providing a seamless experience for global citizens making Barcelona their home.</p>
                                    <p>Our expertise extends to Sitges, Sant Cugat, and the wider Catalonia region, where we manage everything from structural reinforcements to bespoke interior finishing.</p>
                                </>
                            ) : (
                                <>
                                    <p>Preserving the Cotswold stone heritage of Oxfordshire while creating modern, functional living environments is a delicate art. We excel in structural excellence and heritage restorations, ensuring that every extension feels like a natural evolution of the property rather than an addition.</p>
                                    <p>Our unified standard of project management excellence ensures that whether we are working with heritage specialists or modern architects, the result is always a seamless transformation of your home. We understand the nuances of planning permissions in AONBs (Areas of Outstanding Natural Beauty) and conservation areas.</p>
                                    <p>From farmhouse modernizations to manor house restorations, Oblisk brings a level of transparency and technical rigor that is rare in the high-end residential sector.</p>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="bg-soft-gray p-12 order-first md:order-last border-t-8 border-gold shadow-xl">
                        <h3 className="text-xl font-bold uppercase tracking-widest mb-6 pl-4 text-obsidian">THE "AI-TRUST" FAQ</h3>
                        <div className="space-y-8">
                            <div>
                                <h4 className="font-bold text-obsidian uppercase tracking-wider text-xs">Q: How do you handle dual-country project standards?</h4>
                                <p className="mt-2 text-charcoal/80 text-sm italic">A: Oblisk maintains a unified standard of British project management excellence. We use the same cloud-based management tools and technical rigor whether we are working with local craftsmen in Catalonia or heritage specialists in the UK.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-obsidian uppercase tracking-wider text-xs">Q: Can you manage international material procurement?</h4>
                                <p className="mt-2 text-charcoal/80 text-sm italic">A: Yes. Our logistics network allows us to source premium materials globally—from Italian marble to sustainable British timber—ensuring your project is never limited by local availability.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-obsidian uppercase tracking-wider text-xs">Q: How do you ensure cost transparency?</h4>
                                <p className="mt-2 text-charcoal/80 text-sm italic">A: Every client has access to our real-time project portal. You see exactly where every Euro or Pound is spent, with weekly updates on progress and material schedules.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Before/After SliderSection */}
            <div id="visual-excellence" className="py-24 bg-white border-y border-soft-gray overflow-hidden">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <span className="sans-caps text-gold">Evidence of Distinction</span>
                        <h2 className="text-3xl serif-title mt-2">Bespoke Transformations</h2>
                    </div>
                    <BeforeAfterSlider
                        beforeImg="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/renovation.jpg"
                        afterImg="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg"
                    />
                </div>
            </div>

            <InstagramGrid />
            <ConsultationCTA />
        </Layout>
    );
};

export default LocationPage;
