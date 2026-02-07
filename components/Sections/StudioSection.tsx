import React from 'react';
import { EditableText, EditableImage } from '../SiteComponents';

interface StudioSectionProps {
    title: string;
    image: string;
    text: string[];
    video: string;
    philosophyTitle: string;
    philosophyText: string;
    expertiseTitle: string;
    expertiseText: string[];
    isEditable: boolean;
    onUpdate: (path: string[], val: any) => void;
    onImageUpdate: (path: string[], val: string) => void;
}

export const StudioSection: React.FC<StudioSectionProps> = ({
    title, image, text, video, philosophyTitle, philosophyText, expertiseTitle, expertiseText, isEditable, onUpdate, onImageUpdate
}) => {
    return (
        <div className="animate-in fade-in duration-500">
            {/* Studio Hero */}
            <div className="min-h-[100dvh] w-full relative">
                <EditableImage
                    src={image}
                    alt="Studio"
                    isEditing={isEditable}
                    onSave={(val) => onImageUpdate(['studio', 'image'], val)}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white px-6">
                    <EditableText
                        value={title}
                        onSave={(val) => onUpdate(['studio', 'title'], val)}
                        isEditing={isEditable}
                        tag="h1"
                        className="font-serif text-5xl md:text-7xl lg:text-9xl tracking-widest mb-12 pointer-events-auto font-normal uppercase"
                    />
                </div>
            </div>

            <div className="py-32 px-6 md:px-12 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                    <div className="font-sans text-lg md:text-xl text-[#1A1A1A] leading-relaxed font-light">
                        {text.map((txt, i) => (
                            <EditableText
                                key={i}
                                value={txt}
                                onSave={(val) => { const newArr = [...text]; newArr[i] = val; onUpdate(['studio', 'text'], newArr); }}
                                isEditing={isEditable}
                                tag="p"
                                className="mb-6 last:mb-0"
                                multiline
                            />
                        ))}
                    </div>
                    <div className="aspect-square bg-gray-100 relative overflow-hidden rounded-full shadow-2xl max-w-md mx-auto">
                        <EditableImage
                            src={video}
                            alt="Studio Feature"
                            isEditing={isEditable}
                            onSave={(val) => onImageUpdate(['studio', 'video'], val)}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Philosophy & Expertise */}
                <div className="space-y-24">
                    <div className="text-center max-w-3xl mx-auto">
                        <EditableText value={philosophyTitle} onSave={(val) => onUpdate(['studio', 'philosophy_title'], val)} isEditing={isEditable} tag="h3" className="text-xl md:text-2xl font-serif text-[#1A1A1A] mb-8 uppercase tracking-wide text-center font-normal" />
                        <EditableText value={philosophyText} onSave={(val) => onUpdate(['studio', 'philosophy_text'], val)} isEditing={isEditable} tag="p" className="font-sans text-lg md:text-xl text-[#1A1A1A] leading-relaxed font-light" multiline />
                    </div>

                    <div className="bg-[#f9f8f6] p-12 rounded-none">
                        <EditableText value={expertiseTitle} onSave={(val) => onUpdate(['studio', 'expertise_title'], val)} isEditing={isEditable} tag="h3" className="text-xl md:text-2xl font-serif text-[#1A1A1A] mb-8 uppercase tracking-wide text-center font-normal" />
                        <div className="space-y-6 text-gray-600 font-light text-justify leading-relaxed text-sm md:text-base font-sans">
                            {expertiseText.map((txt, i) => (
                                <EditableText
                                    key={i}
                                    value={txt}
                                    onSave={(val) => { const newArr = [...expertiseText]; newArr[i] = val; onUpdate(['studio', 'expertise_text'], newArr); }}
                                    isEditing={isEditable}
                                    tag="p"
                                    multiline
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
