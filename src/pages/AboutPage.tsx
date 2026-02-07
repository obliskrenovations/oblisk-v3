import React from 'react';
import { Helmet } from 'react-helmet-async';
import About from '../../components/About';
import { useLanguage } from '../../contexts/LanguageContext';

const AboutPage: React.FC = () => {
    const { t } = useLanguage();
    return (
        <>
            <Helmet>
                <title>{t('nav.about')} | Oblisk</title>
                <meta name="description" content="Learn about Oblisk's dual-hub strategy connecting Oxfordshire heritage with Barcelona modernism." />
            </Helmet>
            <div className="pt-20">
                <About />
            </div>
        </>
    );
};

export default AboutPage;
