import React from 'react';
import { Helmet } from 'react-helmet-async';
import Blog from '../../components/Blog';
import { useLanguage } from '../../contexts/LanguageContext';

const BlogPage: React.FC = () => {
    const { t } = useLanguage();
    return (
        <>
            <Helmet>
                <title>{t('nav.blog')} | Oblisk</title>
                <meta name="description" content="Insights on luxury architectural trends, heritage restoration, and modern interior design." />
            </Helmet>
            <div className="pt-20">
                <Blog />
            </div>
        </>
    );
};

export default BlogPage;
