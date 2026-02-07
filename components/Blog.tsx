import React from 'react';
import { AIContent } from '../contexts/LanguageContext';

const articles = [
    {
        title: "The Rise of Sustainable Luxury",
        excerpt: "How modern renovations are combining eco-friendly materials with high-end aesthetics.",
        date: "October 12, 2025",
        image: "https://images.unsplash.com/photo-1518005052351-1b6b2dd1dd3c?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Maximizing Value in Oxford Properties",
        excerpt: "Strategic renovation tips for homeowners in Oxfordshire looking to increase market value.",
        date: "September 28, 2025",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Micro-Cement: The Trend That's Here to Stay",
        excerpt: "Why this versatile material is becoming the top choice for bathrooms and kitchens in Barcelona.",
        date: "September 15, 2025",
        image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop"
    }
];

const Blog: React.FC = () => {
    return (
        <section id="blog" className="py-24 bg-surface-light border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block"><AIContent>Insights</AIContent></span>
                        <h2 className="font-display text-4xl text-black"><AIContent>The Oblisk Journal</AIContent></h2>
                    </div>
                    <button className="hidden md:block text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-accent-gold hover:border-accent-gold transition-colors">
                        <AIContent>View All Articles</AIContent>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {articles.map((article, idx) => (
                        <div key={idx} className="group cursor-pointer">
                            <div className="overflow-hidden mb-6 aspect-[3/2]">
                                <img 
                                    src={article.image} 
                                    alt={article.title} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <span className="text-xs text-gray-400 uppercase tracking-widest mb-3 block"><AIContent>{article.date}</AIContent></span>
                            <h3 className="font-display text-xl text-black mb-3 group-hover:text-accent-gold transition-colors">
                                <AIContent>{article.title}</AIContent>
                            </h3>
                            <p className="text-sm text-gray-500 font-light leading-relaxed">
                                <AIContent>{article.excerpt}</AIContent>
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;