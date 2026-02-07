import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { HeroSection } from '../../components/Sections/HeroSection';
import { IntroSection } from '../../components/Sections/IntroSection';
import { ServicesGrid } from '../../components/Sections/ServicesGrid';
import { dbService } from '../../services/db';
import { Lang } from '../../components/SiteComponents';
import { INITIAL_CONTENT } from '../constants/defaultContent';

import { DualHubs } from '../components/Sections/DualHubs';
import { ProcessSteps } from '../components/Sections/ProcessSteps';
import { FAQSection } from '../components/Sections/FAQSection';

interface HomeProps {
    lang: Lang;
    isEditable?: boolean;
}

const Home: React.FC<HomeProps> = ({ lang, isEditable = false }) => {
    // ... existing code ...

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content} isEditable={isEditable} isFullHero={true}>
            <SEO
                title={content.hero?.title || "OBLISK - Premium Interior Design & Renovation"}
                description={content.intro?.text || "High-end renovation services."}
                canonical={`https://www.oblisk.us/${lang === 'ES' ? '' : lang.toLowerCase()}`}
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

            {/* New Hybrid Content Integration */}
            <DualHubs />

            <IntroSection
                title={content.intro?.title}
                text={content.intro?.text}
                isEditable={isEditable}
                onUpdate={handleUpdate}
            />

            <ServicesGrid
                items={content.services?.items || []}
                isEditable={isEditable}
                onUpdate={handleUpdate}
                onImageUpdate={handleUpdate}
            />

            <ProcessSteps />
            <FAQSection />
        </Layout>
    );
};

export default Home;
