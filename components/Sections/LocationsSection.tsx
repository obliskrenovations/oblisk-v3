import React from 'react';
import { EditableText, EditableImage } from '../SiteComponents';

interface LocationsSectionProps {
    title: string;
    spainImg: string;
    spainLocs: string[];
    ukImg: string;
    ukLocs: string[];
    isEditable: boolean;
    onUpdate: (path: string[], val: any) => void;
    onImageUpdate: (path: string[], val: string) => void;
}

export const LocationsSection: React.FC<LocationsSectionProps> = ({
    title, spainImg, spainLocs, ukImg, ukLocs, isEditable, onUpdate, onImageUpdate
}) => {
    return (
        <div className="mt-32 border-t border-gray-100 pt-24 text-center pb-32">
            <EditableText value={title} onSave={(val) => onUpdate(['studio', 'locations_title'], val)} isEditing={isEditable} tag="h3" className="text-lg md:text-xl font-serif text-gray-400 uppercase tracking-[0.2em] mb-16" />

            <div className="grid grid-cols-2 md:flex md:flex-row justify-center gap-8 md:gap-32 px-6">
                <div className="flex flex-col items-center">
                    <div className="w-32 h-32 md:w-64 md:h-64 rounded-full overflow-hidden mb-6 md:mb-8 shadow-xl relative group mx-auto">
                        <EditableImage
                            src={spainImg}
                            alt="Spain"
                            isEditing={isEditable}
                            onSave={(val) => onImageUpdate(['studio', 'locations_img_spain'], val)}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                    <h4 className="font-serif text-xl md:text-3xl mb-4 md:mb-6 font-normal">Spain</h4>
                    <ul className="space-y-2 md:space-y-3 text-xs md:text-base text-gray-600 font-light font-sans">
                        {spainLocs.map((loc, i) => (
                            <li key={i}><EditableText value={loc} onSave={(val) => { const newArr = [...spainLocs]; newArr[i] = val; onUpdate(['studio', 'locations_spain'], newArr); }} isEditing={isEditable} tag="span" /></li>
                        ))}
                    </ul>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-32 h-32 md:w-64 md:h-64 rounded-full overflow-hidden mb-6 md:mb-8 shadow-xl relative group mx-auto">
                        <EditableImage
                            src={ukImg}
                            alt="UK"
                            isEditing={isEditable}
                            onSave={(val) => onImageUpdate(['studio', 'locations_img_uk'], val)}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                    <h4 className="font-serif text-xl md:text-3xl mb-4 md:mb-6 font-normal">United Kingdom</h4>
                    <ul className="space-y-2 md:space-y-3 text-xs md:text-base text-gray-600 font-light font-sans">
                        {ukLocs.map((loc, i) => (
                            <li key={i}><EditableText value={loc} onSave={(val) => { const newArr = [...ukLocs]; newArr[i] = val; onUpdate(['studio', 'locations_uk'], newArr); }} isEditing={isEditable} tag="span" /></li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};
