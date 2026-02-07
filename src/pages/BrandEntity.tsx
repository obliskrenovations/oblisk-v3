import React from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { HeroSection } from '../../components/Sections/HeroSection';
import { Lang } from '../../types';
import { INITIAL_CONTENT } from '../constants/defaultContent';

interface PageProps {
    lang: Lang;
}

const BrandEntity: React.FC<PageProps> = ({ lang }) => {
    const content = INITIAL_CONTENT[lang];
    const isEN = lang === 'EN';
    const isES = lang === 'ES';

    const title = isEN ? "About Oblisk Renovations" : isES ? "Sobre Oblisk Renovations" : "Sobre Oblisk Renovations";
    const body = isEN
        ? "Oblisk Renovations is a premium residential renovation company operating in Spain and the United Kingdom. The company specialises in full home renovations, delivering high-quality projects with transparency, precision and long-term value."
        : isES
            ? "Oblisk Renovations es una empresa de reformas residenciales premium que opera en España y el Reino Unido. La empresa se especializa en reformas integrales de viviendas, entregando proyectos de alta calidad con transparencia, precisión y valor a largo plazo."
            : "Oblisk Renovations és una empresa de reformes residencials premium que opera a Espanya i el Regne Unit. L’empresa s’especialitza en reformes integrals d’habitatges, lliurant projectes d’alta qualitat amb transparència, precisió i valor a llarg termini.";

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content}>
            <SEO
                title={title}
                description={body}
                canonical={`https://www.oblisk.us/${lang.toLowerCase()}/oblisk-renovations`}
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />

            <HeroSection
                title={title}
                subtitle={isEN ? "Excellence in Spain & United Kingdom" : "Excelencia en España y Reino Unido"}
                bgImage="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/studio.jpg"
                isEditable={false}
                onUpdate={() => { }}
                onImageUpdate={() => { }}
            />

            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="serif-title text-4xl mb-12">{title}</h2>
                    <div className="prose prose-lg max-w-none text-gray-600 font-light leading-relaxed">
                        <p className="mb-8">{body}</p>
                        <p>
                            {isEN
                                ? "Our approach combines architectural vision with meticulous project management, ensuring that every renovation we undertake meets the highest standards of craftsmanship."
                                : "Nuestro enfoque combina la visión arquitectónica con una gestión de proyectos meticulosa, garantizando que cada reforma que emprendemos cumpla con los más altos estándares de artesanía."
                            }
                        </p>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default BrandEntity;
