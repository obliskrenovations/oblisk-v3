import React from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { FloatingContactButtons } from '../SiteComponents';
import { Lang } from '../SiteComponents';
import { ConsultationCTA } from '../ConsultationCTA';

interface LayoutProps {
    children: React.ReactNode;
    lang: Lang;
    onLangSwitch: (lang: Lang) => void;
    content: any;
    isEditable?: boolean;
    handleContentUpdate?: (path: string[], val: string) => void;
    isStudioPage?: boolean;
    isFullHero?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
    children,
    lang,
    onLangSwitch,
    content,
    isEditable = false,
    handleContentUpdate = () => { },
    isStudioPage = false,
    isFullHero = false
}) => {
    return (
        <div className="bg-white text-[#1A1A1A] overflow-x-hidden font-sans selection:bg-[#545e46] selection:text-white relative">
            <Navigation lang={lang} onLangSwitch={onLangSwitch} isStudioPage={isStudioPage} isFullHero={isFullHero} />
            <main>
                {children}
            </main>
            <Footer lang={lang} content={content} isEditable={isEditable} handleContentUpdate={handleContentUpdate} />
            {content && (
                <FloatingContactButtons
                    onContactClick={() => { }} // Handle correctly in pages if needed or global
                    t={content[lang]}
                    isEditable={isEditable}
                    handleContentUpdate={handleContentUpdate}
                />
            )}
            <ConsultationCTA />
        </div>
    );
};
