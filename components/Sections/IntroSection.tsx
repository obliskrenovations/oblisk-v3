import React from 'react';
import { EditableText, FadeSection } from '../SiteComponents';

interface IntroSectionProps {
    title: string;
    text: string;
    isEditable: boolean;
    onUpdate: (path: string[], val: string) => void;
    id?: string;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ title, text, isEditable, onUpdate, id }) => {
    return (
        <FadeSection id={id} className="py-32 px-6 md:px-12 max-w-4xl mx-auto text-center">
            <EditableText
                value={title}
                onSave={(val) => onUpdate(['intro', 'title'], val)}
                isEditing={isEditable}
                tag="h2"
                className="text-3xl md:text-4xl font-normal text-[#1A1A1A] uppercase tracking-wide mb-8 font-serif"
            />
            <EditableText
                value={text}
                onSave={(val) => onUpdate(['intro', 'text'], val)}
                isEditing={isEditable}
                multiline
                className="font-sans text-lg md:text-xl text-gray-600 leading-relaxed font-light"
            />
        </FadeSection>
    );
};
