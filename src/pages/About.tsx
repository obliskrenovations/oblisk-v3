import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { StudioSection } from '../../components/Sections/StudioSection';
import { LocationsSection } from '../../components/Sections/LocationsSection';
import { dbService } from '../../services/db';
import { Lang } from '../../components/SiteComponents';
import { INITIAL_CONTENT } from '../constants/defaultContent';

interface AboutPageProps {
    lang: Lang;
    isEditable?: boolean;
}

const About: React.FC<AboutPageProps> = ({ lang, isEditable = false }) => {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const data = await dbService.getSettings(`page_about_${lang.toLowerCase()}`);
                if (data) setContent(data);
                else {
                    const globalData = await dbService.getSettings('site_content');
                    if (globalData && globalData[lang]) setContent(globalData[lang]);
                    else setContent(INITIAL_CONTENT[lang]);
                }
            } catch (error) {
                console.error("Fetch error:", error);
                setContent(INITIAL_CONTENT[lang]);
            }
            setLoading(false);
        };
        fetchContent();
    }, [lang]);

    if (loading || !content) return <div className="min-h-screen flex items-center justify-center font-serif tracking-widest uppercase">Loading About...</div>;

    const s = content.studio || {};

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content} isEditable={isEditable} isStudioPage={true}>
            <SEO
                title={`${s.title || 'Studio'} | OBLISK`}
                description="Learn about OBLISK and our interior design philosophy."
                canonical="https://www.oblisk.us/about"
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />
            <StudioSection
                title={s.title}
                image={s.image}
                text={s.text || []}
                video={s.video}
                philosophyTitle={s.philosophy_title}
                philosophyText={s.philosophy_text}
                expertiseTitle={s.expertise_title}
                expertiseText={s.expertise_text || []}
                isEditable={isEditable}
                onUpdate={() => { }}
                onImageUpdate={() => { }}
            />
            <LocationsSection
                title={s.locations_title}
                spainImg={s.locations_img_spain}
                spainLocs={s.locations_spain || []}
                ukImg={s.locations_img_uk}
                ukLocs={s.locations_uk || []}
                isEditable={isEditable}
                onUpdate={() => { }}
                onImageUpdate={() => { }}
            />
        </Layout>
    );
};

export default About;
