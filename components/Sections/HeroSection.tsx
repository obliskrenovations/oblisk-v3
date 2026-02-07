import React from 'react';
import { EditableText, EditableImage } from '../SiteComponents';

interface HeroSectionProps {
    title: string;
    subtitle: string;
    bgImage: string;
    isEditable: boolean;
    onUpdate: (path: string[], val: string) => void;
    onImageUpdate: (path: string[], val: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ title, subtitle, bgImage, isEditable, onUpdate, onImageUpdate }) => {
    return (
        <div className="min-h-[100dvh] w-full relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <EditableImage
                    src={bgImage}
                    alt="Hero"
                    isEditing={isEditable}
                    onSave={(val) => onImageUpdate(['hero', 'bgImage'], val)}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
            </div>
            <div className="z-10 text-center text-white max-w-5xl px-6 fade-up-element in-view pointer-events-auto">
                <EditableText
                    value={title}
                    onSave={(val) => onUpdate(['hero', 'title'], val)}
                    isEditing={isEditable}
                    tag="h1"
                    className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 tracking-wide leading-tight pointer-events-auto font-normal uppercase"
                />
                <EditableText
                    value={subtitle}
                    onSave={(val) => onUpdate(['hero', 'subtitle'], val)}
                    isEditing={isEditable}
                    className="text-sm md:text-lg uppercase tracking-[0.3em] font-light text-white/90 mb-12 pointer-events-auto font-sans"
                />
                <button
                    onClick={() => document.getElementById('next-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="border border-white text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all pointer-events-auto"
                >
                    Discover
                </button>
            </div>
        </div>
    );
};
