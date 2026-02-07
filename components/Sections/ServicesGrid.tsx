import React from 'react';
import { EditableText, EditableImage, FadeSection } from '../SiteComponents';

interface ServicesGridProps {
    items: any[];
    isEditable: boolean;
    onUpdate: (path: string[], val: string) => void;
    onImageUpdate: (path: string[], val: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ items, isEditable, onUpdate, onImageUpdate }) => {
    return (
        <div id="services" className="grid grid-cols-1 md:grid-cols-2">
            {items.map((item, idx) => (
                <FadeSection key={idx} className="group relative h-[500px] md:h-[700px] overflow-hidden cursor-pointer">
                    <EditableImage
                        src={item.img}
                        alt={item.title}
                        isEditing={isEditable}
                        onSave={(val) => onImageUpdate(['services', 'items', idx.toString(), 'img'], val)}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 pointer-events-none"></div>
                    <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8 text-center pointer-events-auto">
                        <EditableText
                            value={item.title}
                            onSave={(val) => onUpdate(['services', 'items', idx.toString(), 'title'], val)}
                            isEditing={isEditable}
                            tag="h3"
                            className="font-serif text-3xl md:text-4xl mb-4 tracking-wide pointer-events-auto font-normal uppercase"
                        />
                        <div className="h-px w-12 bg-white mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <EditableText
                            value={item.desc}
                            onSave={(val) => onUpdate(['services', 'items', idx.toString(), 'desc'], val)}
                            isEditing={isEditable}
                            className="text-sm font-light uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0 transform pointer-events-auto font-sans"
                        />
                    </div>
                </FadeSection>
            ))}
        </div>
    );
};
