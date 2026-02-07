import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    canonical?: string;
    lang?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description, canonical, lang = 'en' }) => {
    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            {canonical && <link rel="canonical" href={canonical} />}
            <html lang={lang} />

            {/* Multi-language SEO */}
            <link rel="alternate" hrefLang="es-es" href="https://www.oblisk.us/es/" />
            <link rel="alternate" hrefLang="ca-es" href="https://www.oblisk.us/ca/" />
            <link rel="alternate" hrefLang="en-gb" href="https://www.oblisk.us/en/" />
            <link rel="alternate" hrefLang="x-default" href="https://www.oblisk.us/en/" />
        </Helmet>
    );
};

export default SEO;
