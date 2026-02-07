import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { ContactModal } from '../../components/SiteComponents';
import { dbService } from '../../services/db';
import { Lang } from '../../components/SiteComponents';
import { INITIAL_CONTENT } from '../constants/defaultContent';

interface ContactPageProps {
    lang: Lang;
    isEditable?: boolean;
}

const Contact: React.FC<ContactPageProps> = ({ lang, isEditable = false }) => {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const data = await dbService.getSettings(`page_contact_${lang.toLowerCase()}`);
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

    if (loading || !content) return <div className="min-h-screen flex items-center justify-center font-serif tracking-widest uppercase">Loading Contact...</div>;

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content} isEditable={isEditable}>
            <SEO
                title={`Contact | OBLISK`}
                description="Get in touch with OBLISK for your next renovation project."
                canonical="https://www.oblisk.us/contact"
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />
            <div className="min-h-screen pt-40 pb-20 px-6 flex items-center justify-center bg-[#F9F8F6]">
                <div className="w-full max-w-lg">
                    <ContactModal onClose={() => window.history.back()} />
                </div>
            </div>
        </Layout>
    );
};

export default Contact;
