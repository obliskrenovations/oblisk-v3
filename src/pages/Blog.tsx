import React from 'react';
import { Layout } from '../../components/Layout/Layout';
import SEO from '../../components/SEO';
import { HeroSection } from '../../components/Sections/HeroSection';
import { Lang } from '../../types';
import { INITIAL_CONTENT } from '../constants/defaultContent';
import { Link } from 'react-router-dom';

interface PageProps {
    lang: Lang;
}

const Blog: React.FC<PageProps> = ({ lang }) => {
    const content = INITIAL_CONTENT[lang];
    const blogData = content.blog;

    return (
        <Layout lang={lang} onLangSwitch={() => { }} content={content}>
            <SEO
                title={blogData?.framework_title || "Blog - Oblisk Renovations"}
                description="Insights, guides, and trends in premium home renovations."
                canonical={`https://www.oblisk.us/${lang.toLowerCase()}/blog`}
            />

            <HeroSection
                title={blogData?.framework_title || "Insights"}
                subtitle="Expertise in Residential Architecture"
                bgImage="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/materials2.jpg"
                isEditable={false}
                onUpdate={() => { }}
                onImageUpdate={() => { }}
            />

            <section className="py-24 bg-[#F9F8F6]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {blogData?.posts.map(post => (
                            <Link key={post.id} to={`/${lang.toLowerCase()}/blog/${post.slug}`} className="group bg-white overflow-hidden transition-all hover:shadow-xl">
                                <div className="aspect-[16/10] overflow-hidden">
                                    <img
                                        src={post.image || "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/renovation.jpg"}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        alt={post.title}
                                    />
                                </div>
                                <div className="p-8">
                                    <span className="text-[10px] font-bold tracking-[0.2em] text-oblisk uppercase mb-4 block">{post.date}</span>
                                    <h3 className="serif-title text-2xl mb-4 group-hover:text-oblisk transition-colors">{post.title}</h3>
                                    <p className="text-sm text-gray-500 font-light leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>
                                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase border-b border-charcoal pb-1">Read More</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Blog;
