import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { HeroSection } from '../../components/Sections/HeroSection';
import { IntroSection } from '../../components/Sections/IntroSection';
import { dbService } from '../../services/db';
import { Lang } from '../../components/SiteComponents';
import { INITIAL_CONTENT } from '../constants/defaultContent';

interface PageProps {
    lang: Lang;
    isEditable?: boolean;
}

const Renovations: React.FC<PageProps> = ({ lang, isEditable = false }) => {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const data = await dbService.getSettings(`page_renovations_${lang.toLowerCase()}`);
                if (data) {
                    setContent(data);
                } else {
                    setContent(INITIAL_CONTENT[lang].renovations_page);
                }
            } catch (error) {
                console.error("Fetch error:", error);
                setContent(INITIAL_CONTENT[lang].renovations_page);
            }
            setLoading(false);
        };
        fetchContent();
    }, [lang]);

    const handleUpdate = (path: string[], val: string) => {
        // Implementation for saving page-specific content
    };

    if (loading || !content) return <div className="min-h-screen flex items-center justify-center font-serif tracking-widest uppercase">Loading...</div>;

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content} isEditable={isEditable}>
            <SEO
                title={content.hero?.title || "OBLISK - Full Renovations"}
                description={content.intro?.text || "High-end comprehensive renovation services."}
                canonical={`https://www.oblisk.us/renovations`}
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />
            <HeroSection
                title={content.hero?.title}
                subtitle={content.hero?.subtitle}
                bgImage={content.hero?.bgImage}
                isEditable={isEditable}
                onUpdate={handleUpdate}
                onImageUpdate={handleUpdate}
            />
            <IntroSection
                title={content.intro?.title}
                text={content.intro?.text}
                isEditable={isEditable}
                onUpdate={handleUpdate}
            />

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        {content.steps?.map((step: any, i: number) => (
                            <div key={i} className="flex flex-col">
                                <span className="text-[10px] font-bold tracking-[0.3em] text-gray-300 mb-6">0{i + 1}</span>
                                <h3 className="text-xs font-bold tracking-[0.2em] mb-4 uppercase">{step.title}</h3>
                                <p className="text-sm text-gray-500 font-light leading-relaxed">{step.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Renovations;
