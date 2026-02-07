import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { Lang } from '../../types';
import { INITIAL_CONTENT } from '../constants/defaultContent';

const BlogPost: React.FC = () => {
    const { lang: langParam, slug } = useParams<{ lang: string; slug: string }>();
    const lang = langParam?.toUpperCase() as Lang || 'EN';
    const content = INITIAL_CONTENT[lang];
    const post = content.blog?.posts.find(p => p.slug === slug);

    if (!post) return <Navigate to={`/${lang.toLowerCase()}/blog`} replace />;

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content}>
            <SEO
                title={post.title}
                description={post.excerpt}
                canonical={`https://www.oblisk.us/${lang.toLowerCase()}/blog/${post.slug}`}
                lang={lang === 'EN' ? 'en-gb' : lang === 'ES' ? 'es-es' : 'ca-es'}
            />

            <article className="pt-48 pb-24 bg-white">
                <div className="max-w-4xl mx-auto px-6">
                    <span className="text-[10px] font-bold tracking-[0.3em] text-oblisk uppercase mb-8 block">
                        {post.date}
                    </span>
                    <h1 className="serif-title text-4xl md:text-6xl mb-12 leading-tight">
                        {post.title}
                    </h1>

                    {post.image && (
                        <div className="aspect-[21/9] mb-16 overflow-hidden">
                            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                        </div>
                    )}

                    <div className="prose prose-xl max-w-none text-gray-600 font-light leading-relaxed whitespace-pre-wrap article-content">
                        {post.content}
                    </div>
                </div>
            </article>
        </Layout>
    );
};

export default BlogPost;
