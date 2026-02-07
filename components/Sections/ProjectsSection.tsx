import React from 'react';
import { EditableText, EditableImage, FadeSection } from '../SiteComponents';
import { ArrowRight } from 'lucide-react';

interface ProjectsSectionProps {
    title: string;
    pageTitle: string;
    items: any[];
    isEditable: boolean;
    onUpdate: (path: string[], val: string) => void;
    onImageUpdate: (path: string[], val: string) => void;
    onSelectProject: (project: any) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ title, pageTitle, items, isEditable, onUpdate, onImageUpdate, onSelectProject }) => {
    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-32 pt-32">
            <div className="text-center mb-24">
                <EditableText value={pageTitle} onSave={(val) => onUpdate(['projects', 'page_title'], val)} isEditing={isEditable} className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 font-serif" />
                <EditableText value={title} onSave={(val) => onUpdate(['projects', 'title'], val)} isEditing={isEditable} tag="h1" className="font-serif text-5xl md:text-7xl text-[#1A1A1A] font-normal uppercase" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                {items.map((item, idx) => (
                    <FadeSection key={idx} className="group cursor-pointer">
                        <div className="aspect-[4/3] overflow-hidden mb-6 relative" onClick={() => onSelectProject(item)}>
                            <EditableImage
                                src={item.img}
                                alt={item.title}
                                isEditing={isEditable}
                                onSave={(val) => onImageUpdate(['projects', 'items', idx.toString(), 'img'], val)}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none"></div>
                        </div>
                        <div onClick={() => onSelectProject(item)}>
                            <EditableText value={item.title} onSave={(val) => onUpdate(['projects', 'items', idx.toString(), 'title'], val)} isEditing={isEditable} tag="h3" className="font-serif text-2xl text-[#1A1A1A] mb-2 group-hover:text-[#545e46] transition-colors font-normal uppercase" />
                            <div className="flex justify-between items-end border-b border-gray-200 pb-4">
                                <EditableText value={item.category} onSave={(val) => onUpdate(['projects', 'items', idx.toString(), 'category'], val)} isEditing={isEditable} className="text-xs font-bold text-gray-400 uppercase tracking-widest" />
                                <ArrowRight size={16} className="text-gray-400 group-hover:text-[#545e46] transform group-hover:translate-x-2 transition-all" />
                            </div>
                        </div>
                    </FadeSection>
                ))}
            </div>
        </div>
    );
};
