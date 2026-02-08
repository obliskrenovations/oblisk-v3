import React, { useEffect } from 'react';
import SeoHead from '../components/SeoHead';
import Hero from '../../components/Hero';
import Process from '../../components/Process';
import Renovations from '../../components/Renovations';
import Services from '../../components/Services';
import Portfolio from '../../components/Portfolio';
import BeforeAfter from '../../components/BeforeAfter';
import About from '../../components/About';
import Reviews from '../../components/Reviews';
import Blog from '../../components/Blog';
import FAQ from '../../components/FAQ';
import AreasCovered from '../../components/AreasCovered';
import { useLanguage } from '../../contexts/LanguageContext';

const HomeEs: React.FC = () => {
    const { setLanguage, t } = useLanguage();

    useEffect(() => {
        setLanguage('es');
    }, [setLanguage]);

    return (
        <>
            <SeoHead
                titleKey="meta.home.title"
                descriptionKey="meta.home.description"
                path="/es"
                includeLocalBusiness={true}
            />
            <Hero
                h1={t('hero.title')}
                subtitle={t('hero.hook')}
                cta={t('hero.cta')}
            />
            <Renovations />
            <Process />
            <Services />
            <Portfolio />
            <BeforeAfter />
            <About />
            <Reviews />
            <Blog />
            <FAQ />
            <AreasCovered />
        </>
    );
};

export default HomeEs;
