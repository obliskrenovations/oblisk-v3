import React from 'react';
import { Helmet } from 'react-helmet-async';
import Renovations from '../../components/Renovations';
import { useLanguage } from '../../contexts/LanguageContext';

const RenovationsPage: React.FC = () => {
    const { t } = useLanguage();
    return (
        <>
            <Helmet>
                <title>{t('nav.renovations')} | Oblisk</title>
                <meta name="description" content="Luxury renovations in Oxfordshire and Barcelona. Transform your property with our bespoke architectural and interior design services." />
            </Helmet>
            <div className="pt-20">
                <Renovations />
            </div>
        </>
    );
};

export default RenovationsPage;
