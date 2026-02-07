import React from 'react';
import { Helmet } from 'react-helmet-async';
import Services from '../../components/Services';
import { useLanguage } from '../../contexts/LanguageContext';

const ServicesPage: React.FC = () => {
    const { t } = useLanguage();
    return (
        <>
            <Helmet>
                <title>{t('nav.services')} | Oblisk</title>
                <meta name="description" content="Comprehensive architectural and design services. Kitchens, bathrooms, structural work, and new builds." />
            </Helmet>
            <div className="pt-20">
                <Services />
            </div>
        </>
    );
};

export default ServicesPage;
