import React from 'react';
import { Instagram } from 'lucide-react';

const INSTA_IMAGES = [
    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-boho.png",
    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/kitchen-copper.png",
    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg",
    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/bathroom-chipping.jpg",
    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/farmhouse1.jpg",
    "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/materials2.jpg"
];

export const InstagramGrid: React.FC = () => {
    return (
        <section className="py-24 bg-soft-gray overflow-hidden">
            <div className="max-w-[1800px] mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <span className="sans-caps text-gold">Brand Identity</span>
                        <h2 className="text-4xl serif-title mt-2 text-obsidian">Curated Interiors</h2>
                    </div>
                    <a
                        href="https://www.instagram.com/oblisk_renovations"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase hover:text-gold transition-colors"
                    >
                        <Instagram size={16} />
                        <span>Follow our journey</span>
                    </a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {INSTA_IMAGES.map((img, idx) => (
                        <div key={idx} className="aspect-square relative group overflow-hidden bg-charcoal">
                            <img
                                src={img}
                                alt={`Instagram post ${idx + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-obsidian/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Instagram className="text-white" size={24} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
