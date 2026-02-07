import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../../contexts/LanguageContext';

interface SeoHeadProps {
    titleKey: string;
    descriptionKey: string;
    path: string;
    includeLocalBusiness?: boolean;
}

const SeoHead: React.FC<SeoHeadProps> = ({ titleKey, descriptionKey, path, includeLocalBusiness = false }) => {
    const { t, language } = useLanguage();
    const baseUrl = 'https://www.oblisk.us';
    const canonicalUrl = `${baseUrl}/${language}${path}`;

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "HomeAndConstructionBusiness",
        "name": "Oblisk Renovations",
        "description": t(descriptionKey),
        "url": baseUrl,
        "logo": "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png",
        "image": "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png",
        "telephone": "+34 656 340 330",
        "email": "info@oblisk.us",
        "address": [
            {
                "@type": "PostalAddress",
                "streetAddress": "Carrer de Mallorca",
                "addressLocality": "Barcelona",
                "addressRegion": "Catalonia",
                "postalCode": "08008",
                "addressCountry": "ES"
            },
            {
                "@type": "PostalAddress",
                "addressLocality": "Oxfordshire",
                "addressCountry": "GB"
            }
        ],
        "areaServed": [
            "Barcelona", "Sitges", "Sant Cugat del Vallès", "Costa Brava",
            "Oxfordshire", "Cotswolds", "Oxford"
        ],
        "priceRange": "€€€€",
        "sameAs": [
            "https://www.instagram.com/oblisk_renovations",
            "https://www.linkedin.com/company/oblisk"
        ]
    };

    return (
        <Helmet>
            <html lang={language} />
            <title>{t(titleKey)}</title>
            <meta name="description" content={t(descriptionKey)} />
            <link rel="canonical" href={canonicalUrl} />

            {/* Hreflang Tags */}
            <link rel="alternate" hrefLang="en" href={`${baseUrl}/en${path}`} />
            <link rel="alternate" hrefLang="es" href={`${baseUrl}/es${path}`} />
            <link rel="alternate" hrefLang="ca" href={`${baseUrl}/ca${path}`} />
            <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/en${path}`} />

            {/* Open Graph */}
            <meta property="og:title" content={t(titleKey)} />
            <meta property="og:description" content={t(descriptionKey)} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:type" content="website" />
            <meta property="og:image" content="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png" />
            <meta property="og:site_name" content="Oblisk Renovations" />
            <meta property="og:locale" content={language === 'es' ? 'es_ES' : language === 'ca' ? 'ca_ES' : 'en_GB'} />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={t(titleKey)} />
            <meta name="twitter:description" content={t(descriptionKey)} />

            {/* JSON-LD Schema */}
            {includeLocalBusiness && (
                <script type="application/ld+json">
                    {JSON.stringify(localBusinessSchema)}
                </script>
            )}
        </Helmet>
    );
};

export default SeoHead;
