
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, User } from 'lucide-react';
import { CONTENT } from '../../src/data/content';

interface HeaderProps {
    lang: 'EN' | 'ES' | 'CA';
    setLang: (lang: 'EN' | 'ES' | 'CA') => void;
}

const ObliskLogo = ({ className = "" }: { className?: string }) => (
    <img
        src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png"
        alt="OBLISK Logo"
        className={`${className} object-contain`}
    />
);

export default function Header({ lang, setLang }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const t = CONTENT[lang];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t.nav.studio, path: '/' },
        { name: t.nav.services, path: '/services' },
        { name: t.nav.projects, path: '/projects' },
        { name: t.nav.about, path: '/about' },
        { name: t.nav.contact, path: '/contact' }
    ];

    const isActive = (path: string) => {
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    };

    return (
        <>
            <nav className={`fixed w-full z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? 'bg-[#F9F8F6]/95 backdrop-blur-md py-4 shadow-sm border-b border-gray-200/50' : 'bg-transparent py-8'}`}>
                <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center">
                    {/* Logo Section */}
                    <Link to="/" className="z-50 relative">
                        <ObliskLogo className={`h-8 md:h-10 w-auto transition-all duration-500 ${!scrolled ? 'brightness-0 invert' : ''}`} />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`hover:text-[#545e46] transition-colors duration-300 relative group ${isActive(link.path) ? 'text-[#545e46]' : ''}`}
                            >
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 h-px bg-[#545e46] transition-all duration-300 ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="hidden md:flex items-center gap-8">
                        {/* Language Selector */}
                        <div className="flex gap-4 text-[10px] font-bold text-[#545e46] tracking-widest">
                            {(['EN', 'ES', 'CA'] as const).map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLang(l)}
                                    className={`${lang === l ? 'opacity-100 border-b border-[#545e46]' : 'opacity-40 hover:opacity-100'} transition-all`}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>

                        {/* Login Button */}
                        <Link
                            to="/login"
                            className="bg-[#1A1A1A] text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#545e46] transition-all duration-500 hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2"
                        >
                            <User size={14} />
                            {t.nav.login}
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button className="md:hidden z-50 text-[#545e46]" onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-[#F9F8F6] z-40 flex flex-col justify-center items-center transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
                <ObliskLogo className="w-16 h-20 mb-12" />
                <div className="flex flex-col gap-6 text-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setMenuOpen(false)}
                            className={`text-3xl font-serif text-[#1A1A1A] ${isActive(link.path) ? 'text-[#545e46]' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/login"
                        onClick={() => setMenuOpen(false)}
                        className="text-lg font-sans font-bold text-[#545e46] mt-4 uppercase tracking-widest border border-[#545e46] px-8 py-3 rounded-full"
                    >
                        {t.nav.login}
                    </Link>
                </div>
                <div className="flex gap-8 mt-12 text-sm font-bold text-[#545e46]">
                    {(['EN', 'ES', 'CA'] as const).map((l) => (
                        <button
                            key={l}
                            onClick={() => { setLang(l); setMenuOpen(false); }}
                            className={`${lang === l ? 'opacity-100' : 'opacity-40'}`}
                        >
                            {l}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
