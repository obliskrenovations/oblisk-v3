import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { EditableText } from '../SiteComponents';
import { Lang } from '../SiteComponents';

interface FooterProps {
    lang: Lang;
    content: any;
    isEditable?: boolean;
    handleContentUpdate?: (path: string[], val: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, content, isEditable = false, handleContentUpdate = () => { } }) => {
    const t = content;
    if (!t || !t.footer) return null;

    return (
        <footer id="contact" className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
                <div className="max-w-md">
                    <EditableText value={t.footer.contact} onSave={(val) => handleContentUpdate(['footer', 'contact'], val)} isEditing={isEditable} tag="h2" className="font-serif text-3xl mb-8 font-normal" />
                    <div className="space-y-4 text-sm font-light text-white/70 font-sans">
                        <p className="flex items-center gap-3">
                            <Mail size={16} />
                            <EditableText value={t.footer.email} onSave={(val) => handleContentUpdate(['footer', 'email'], val)} isEditing={isEditable} tag="a" href={`mailto:${t.footer.email}`} />
                        </p>
                        <p className="flex items-center gap-3">
                            <Phone size={16} />
                            <EditableText value={t.footer.phone} onSave={(val) => handleContentUpdate(['footer', 'phone'], val)} isEditing={isEditable} tag="a" href={`tel:${t.footer.phone}`} />
                        </p>
                        <div className={`pt-4 space-y-4 ${lang === 'EN' ? 'opacity-100' : 'opacity-60'}`}>
                            <p className="flex items-center gap-3">
                                <MapPin size={16} className={lang === 'EN' ? 'text-oblisk' : ''} />
                                <EditableText value={t.footer.address_uk} onSave={(val) => handleContentUpdate(['footer', 'address_uk'], val)} isEditing={isEditable} tag="a" className={lang === 'EN' ? 'font-bold' : ''} />
                            </p>
                        </div>
                        <div className={`space-y-4 ${lang !== 'EN' ? 'opacity-100' : 'opacity-60'}`}>
                            <p className="flex items-center gap-3">
                                <MapPin size={16} className={lang !== 'EN' ? 'text-oblisk' : ''} />
                                <EditableText value={t.footer.address_es} onSave={(val) => handleContentUpdate(['footer', 'address_es'], val)} isEditing={isEditable} tag="a" className={lang !== 'EN' ? 'font-bold' : ''} />
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-6 h-full justify-between">
                    <div className="text-right">
                        <img
                            src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png"
                            alt="OBLISK"
                            className="h-10 w-auto object-contain ml-auto mb-4 brightness-0 invert"
                        />
                        <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase">Interior Design & Renovation</p>
                    </div>
                    <div className="text-right text-[10px] tracking-widest opacity-30 uppercase font-bold">
                        © {new Date().getFullYear()} OBLISK. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};
