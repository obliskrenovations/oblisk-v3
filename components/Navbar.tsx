import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { language, setLanguage, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
        // Prevent scrolling when menu is open
        if (!menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };

    const closeMenu = () => {
        setMenuOpen(false);
        document.body.style.overflow = 'auto';
    };

    // Navbar classes
    // Always black text because Hero is now split (White background on left)
    const navbarClasses = `fixed w-full z-50 transition-all duration-500 ${scrolled
        ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm'
        : 'bg-transparent py-8'
        }`;



    return (
        <>
            <nav className={navbarClasses}>
                <div className="max-w-[1920px] mx-auto px-6 lg:px-12 flex justify-between items-center">
                    {/* Logo */}
                    <Link to={`/${language}`} className="relative z-50 group" onClick={closeMenu}>
                        <img
                            src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png"
                            alt="Oblisk"
                            className={`transition-all duration-300 ${scrolled ? 'h-8' : 'h-10'} ${menuOpen
                                    ? 'filter brightness-0 invert'
                                    : scrolled
                                        ? 'filter brightness-0'
                                        : 'filter brightness-0 invert lg:invert-0'
                                }`}
                        // Logo logic:
                        // Menu Open: White (inverted black)
                        // Scrolled: Black
                        // Unscrolled:
                        //   - Mobile: White (inverted black) -> over video
                        //   - Desktop: Black (inverted white? No, invert-0 removes invert) -> over white bg
                        //     Note: brightness-0 makes it black. invert makes it white. invert-0 makes it black again.
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-12">
                        <div className={`flex gap-8 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 ${scrolled ? 'text-black' : 'text-white'}`}>
                            <a href="#renovations" className="hover:text-accent-gold transition-colors">{t('nav.renovations')}</a>
                            <a href="#services" className="hover:text-accent-gold transition-colors">{t('nav.services')}</a>
                            <a href="#process" className="hover:text-accent-gold transition-colors">{t('nav.about')}</a>
                            <a href="#portfolio" className="hover:text-accent-gold transition-colors">{t('nav.portfolio')}</a>
                            <a href="#contact" className="hover:text-accent-gold transition-colors">{t('nav.contact')}</a>
                        </div>

                        <div className="flex items-center gap-6">
                            {/* Language Switcher */}
                            <div className={`flex items-center border rounded-full px-3 py-1 backdrop-blur-sm transition-colors duration-300 ${scrolled ? 'border-black/10 bg-white/50' : 'border-white/20 bg-black/20'}`}>
                                {(['en', 'es', 'ca'] as const).map((lang) => (
                                    <button
                                        key={lang}
                                        onClick={() => setLanguage(lang)}
                                        className={`px-2 text-[10px] uppercase tracking-widest transition-colors ${language === lang
                                            ? (scrolled ? 'text-black font-bold' : 'text-white font-bold')
                                            : (scrolled ? 'text-gray-400 hover:text-black' : 'text-white/60 hover:text-white')
                                            }`}
                                    >
                                        {lang}
                                    </button>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <a
                                href="#contact"
                                className={`px-6 py-3 border text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-accent-gold hover:border-accent-gold hover:text-white ${scrolled ? 'border-black text-black' : 'border-white text-white'
                                    }`}
                            >
                                {t('nav.enquire')}
                            </a>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className={`lg:hidden relative z-50 w-10 h-10 flex items-center justify-center transition-colors ${menuOpen || !scrolled ? 'text-white' : 'text-black'}`}
                        aria-label="Toggle Menu"
                    >
                        <span className="material-symbols-outlined text-3xl">
                            {menuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-black z-40 transition-transform duration-500 ease-in-out lg:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'
                }`}>
                <div className="flex flex-col items-center justify-center h-full space-y-8">
                    <a href="#renovations" onClick={closeMenu} className="text-white text-2xl font-display">{t('nav.renovations')}</a>
                    <a href="#services" onClick={closeMenu} className="text-white text-2xl font-display">{t('nav.services')}</a>
                    <a href="#process" onClick={closeMenu} className="text-white text-2xl font-display">{t('nav.about')}</a>
                    <a href="#portfolio" onClick={closeMenu} className="text-white text-2xl font-display">{t('nav.portfolio')}</a>
                    <a href="#contact" onClick={closeMenu} className="text-white text-2xl font-display">{t('nav.contact')}</a>

                    <div className="flex gap-8 mt-8">
                        {/* Social Icons for Mobile */}
                        <a href="#" className="text-white hover:text-accent-gold"><span className="material-symbols-outlined">share</span></a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;