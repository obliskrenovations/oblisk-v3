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

const Kitchens: React.FC<PageProps> = ({ lang, isEditable = false }) => {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const data = await dbService.getSettings(`page_kitchens_${lang.toLowerCase()}`);
                if (data) {
                    setContent(data);
                } else {
                    setContent(INITIAL_CONTENT[lang].kitchens_page);
                }
            } catch (error) {
                console.error("Fetch error:", error);
                setContent(INITIAL_CONTENT[lang].kitchens_page);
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
                title={content.hero?.title || "OBLISK - Bespoke Kitchen Architecture"}
                description={content.intro?.text || "High-end kitchen design and renovation."}
                canonical={`https://www.oblisk.us/kitchens`}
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
                    <h2 className="text-3xl font-serif tracking-widest text-center mb-16 uppercase">{content.features?.title}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {content.features?.items.map((item: any, i: number) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="aspect-[4/5] overflow-hidden mb-6 bg-gray-100">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
                                </div>
                                <h3 className="text-xs font-bold tracking-[0.2em] mb-3 uppercase">{item.title}</h3>
                                <p className="text-sm text-gray-500 font-light leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Kitchens;
