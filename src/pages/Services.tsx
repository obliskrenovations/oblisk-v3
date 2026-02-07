import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { ServicesGrid } from '../../components/Sections/ServicesGrid';
import { IntroSection } from '../../components/Sections/IntroSection';
import { dbService } from '../../services/db';
import { Lang } from '../../components/SiteComponents';
import { INITIAL_CONTENT } from '../constants/defaultContent';

interface ServicesPageProps {
    lang: Lang;
    isEditable?: boolean;
}

const Services: React.FC<ServicesPageProps> = ({ lang, isEditable = false }) => {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const data = await dbService.getSettings(`page_services_${lang.toLowerCase()}`);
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

    if (loading || !content) return <div className="min-h-screen flex items-center justify-center font-serif tracking-widest uppercase">Loading Services...</div>;

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content} isEditable={isEditable}>
            <SEO
                title={`${content.nav?.renovations || 'Renovations'} | OBLISK`}
                description={content.intro?.text || "Our renovation services."}
                canonical="https://www.oblisk.us/services"
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />
            <div className="pt-32">
                <IntroSection
                    title={content.intro?.title || "OUR SERVICES"}
                    text={content.intro?.text}
                    isEditable={isEditable}
                    onUpdate={() => { }}
                />
                <ServicesGrid
                    items={content.services?.items || []}
                    isEditable={isEditable}
                    onUpdate={() => { }}
                    onImageUpdate={() => { }}
                />
            </div>
        </Layout>
    );
};

export default Services;
