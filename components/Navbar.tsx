import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import ContactModal from './ContactModal';

// SVG Icons for Social Media
const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

const TikTokIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
);

const PinterestIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
);

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { language, setLanguage, availableLanguages, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [mobileMenuOpen]);

    const handleNavClick = (e: React.MouseEvent, targetId: string) => {
        e.preventDefault();
        setMobileMenuOpen(false);

        const isHomePage = location.pathname === '/' || location.pathname.match(/^\/(en|es|ca)$/);

        if (isHomePage) {
            const element = document.getElementById(targetId);
            if (element) {
                const headerOffset = 100;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        } else {
            navigate(`/${language}#${targetId}`);
        }
    };

    // Dynamic classes based on scroll state
    const navBgClass = scrolled
        ? 'bg-white shadow-lg py-3'
        : 'bg-transparent py-6 md:py-8';

    const textColorClass = scrolled ? 'text-black' : 'text-white';
    const logoFilterClass = scrolled ? 'brightness-0' : 'brightness-0 invert'; // Black when scrolled, white when transparent

    const navLinkClasses = `relative text-xs font-bold tracking-widest uppercase ${textColorClass} hover:text-accent-gold transition-colors duration-300 cursor-pointer flex items-center gap-1 h-full`;

    return (
        <>
            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
            <nav
                className={`fixed w-full z-50 transition-all duration-500 ${navBgClass} backdrop-blur-md`}
                aria-label="Main Navigation"
            >
                <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center gap-4 z-50">
                            <Link to={`/${language}`} className="flex items-center" aria-label="Oblisk Home" onClick={() => setMobileMenuOpen(false)}>
                                <img
                                    src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png"
                                    alt="Oblisk Renovations Logo"
                                    className={`h-10 md:h-12 w-auto transition-all duration-300 filter ${logoFilterClass}`}
                                />
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex space-x-10 items-center h-full">
                            <Link to={`/${language}`} className={navLinkClasses}>
                                {t('nav.home')}
                            </Link>

                            <Link to={`/${language}/renovations`} className={navLinkClasses}>
                                {t('nav.renovations')}
                            </Link>

                            {/* Services Dropdown */}
                            <div className="group relative h-full flex items-center">
                                <Link to={`/${language}/services`} className={navLinkClasses}>
                                    {t('nav.services')}
                                    <span className="material-symbols-outlined text-[16px]">expand_more</span>
                                </Link>
                                <div className="absolute top-full left-0 w-64 bg-white shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pt-2">
                                    <div className="flex flex-col py-2">
                                        {[
                                            { name: t('nav.kitchens'), id: 'kitchens' },
                                            { name: t('nav.bathrooms'), id: 'bathrooms' },
                                            { name: t('nav.extensions') || 'Extensions', id: 'extensions' },
                                            { name: t('nav.loftConversions') || 'Loft Conversions', id: 'loft-conversions' },
                                            { name: t('nav.structural'), id: 'structural' }
                                        ].map((item) => (
                                            <Link
                                                key={item.id}
                                                to={`/${language}/services#${item.id}`}
                                                className="text-left px-6 py-3 text-xs uppercase tracking-widest text-gray-600 hover:text-accent-gold hover:bg-gray-50 transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <Link to={`/${language}/blog`} className={navLinkClasses}>
                                {t('nav.blog')}
                            </Link>

                            <Link to={`/${language}/about`} className={navLinkClasses}>
                                {t('nav.about')}
                            </Link>
                        </div>

                        {/* Right Side Actions */}
                        <div className="hidden lg:flex items-center gap-6">
                            {/* Social Icons */}
                            <div className="flex items-center gap-3">
                                <a href="#" className={`${textColorClass} hover:text-accent-gold transition-colors`} aria-label="Instagram" title="Instagram">
                                    <InstagramIcon />
                                </a>
                                <a href="#" className={`${textColorClass} hover:text-accent-gold transition-colors`} aria-label="LinkedIn" title="LinkedIn">
                                    <LinkedInIcon />
                                </a>
                                <a href="#" className={`${textColorClass} hover:text-accent-gold transition-colors`} aria-label="TikTok" title="TikTok">
                                    <TikTokIcon />
                                </a>
                                <a href="#" className={`${textColorClass} hover:text-accent-gold transition-colors`} aria-label="Pinterest" title="Pinterest">
                                    <PinterestIcon />
                                </a>
                            </div>

                            {/* Language Selector */}
                            <div className="relative group">
                                <button className={`flex items-center gap-1 text-xs font-bold uppercase tracking-widest ${scrolled ? 'text-gray-500 hover:text-black' : 'text-white/80 hover:text-white'} transition-colors`}>
                                    {language.toUpperCase()}
                                    <span className="material-symbols-outlined text-[14px]">public</span>
                                </button>
                                <div className="absolute top-full right-0 w-32 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pt-2">
                                    <div className="flex flex-col py-1">
                                        {availableLanguages.map((lang) => (
                                            <button
                                                key={lang.code}
                                                onClick={() => setLanguage(lang.code)}
                                                className={`text-left px-4 py-2 text-xs uppercase tracking-widest hover:bg-gray-50 ${language === lang.code ? 'text-accent-gold font-bold' : 'text-gray-600'}`}
                                            >
                                                {lang.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsContactModalOpen(true)}
                                className="bg-black text-white px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-accent-gold transition-all duration-300 shadow-lg"
                            >
                                {t('nav.enquire')}
                            </button>
                        </div>

                        {/* Mobile Menu Toggle */}
                        <div className="lg:hidden flex items-center z-50 gap-4">
                            {/* Mobile Language Toggle */}
                            <button
                                onClick={() => {
                                    const currentIndex = availableLanguages.findIndex(l => l.code === language);
                                    const nextIndex = (currentIndex + 1) % availableLanguages.length;
                                    setLanguage(availableLanguages[nextIndex].code);
                                }}
                                className={`${textColorClass} text-xs font-bold uppercase border ${scrolled ? 'border-black' : 'border-white'} px-2 py-1 rounded-sm`}
                            >
                                {language}
                            </button>

                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className={`${textColorClass} hover:text-accent-gold transition-colors focus:outline-none p-2`}
                                aria-label="Toggle Menu"
                                aria-expanded={mobileMenuOpen}
                            >
                                <span className="material-symbols-outlined text-3xl font-light">
                                    {mobileMenuOpen ? 'close' : 'menu'}
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Dropdown */}
            <div
                className={`lg:hidden fixed inset-0 z-40 bg-white transition-all duration-300 ease-in-out transform ${mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'} overflow-y-auto`}
            >
                <div className="flex flex-col min-h-full pt-28 pb-12 px-8">
                    <Link to={`/${language}`} onClick={() => setMobileMenuOpen(false)} className="relative text-xs font-bold tracking-widest uppercase text-black hover:text-accent-gold transition-colors duration-300 cursor-pointer flex items-center gap-1 h-full text-xl py-3 border-b border-gray-100 w-full">
                        {t('nav.home')}
                    </Link>
                    <Link to={`/${language}/renovations`} onClick={() => setMobileMenuOpen(false)} className="relative text-xs font-bold tracking-widest uppercase text-black hover:text-accent-gold transition-colors duration-300 cursor-pointer flex items-center gap-1 h-full text-xl py-3 border-b border-gray-100 w-full">
                        {t('nav.renovations')}
                    </Link>

                    {/* Mobile Services Accordion */}
                    <div className="border-b border-gray-100">
                        <button
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            className="relative text-xs font-bold tracking-widest uppercase text-black hover:text-accent-gold transition-colors duration-300 cursor-pointer flex items-center gap-1 h-full text-xl py-3 w-full flex justify-between"
                        >
                            {t('nav.services')}
                            <span className={`material-symbols-outlined transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}>expand_more</span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? 'max-h-80' : 'max-h-0'}`}>
                            <div className="flex flex-col pl-4 pb-4 space-y-3">
                                {[
                                    { name: t('nav.kitchens'), id: 'kitchens' },
                                    { name: t('nav.bathrooms'), id: 'bathrooms' },
                                    { name: t('nav.extensions') || 'Extensions', id: 'extensions' },
                                    { name: t('nav.loftConversions') || 'Loft Conversions', id: 'loft-conversions' },
                                    { name: t('nav.structural'), id: 'structural' }
                                ].map((item) => (
                                    <Link
                                        key={item.id}
                                        to={`/${language}/services#${item.id}`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-left text-sm uppercase tracking-widest text-gray-500 hover:text-accent-gold"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Link to={`/${language}/blog`} onClick={() => setMobileMenuOpen(false)} className="relative text-xs font-bold tracking-widest uppercase text-black hover:text-accent-gold transition-colors duration-300 cursor-pointer flex items-center gap-1 h-full text-xl py-3 border-b border-gray-100 w-full">
                        {t('nav.blog')}
                    </Link>
                    <Link to={`/${language}/about`} onClick={() => setMobileMenuOpen(false)} className="relative text-xs font-bold tracking-widest uppercase text-black hover:text-accent-gold transition-colors duration-300 cursor-pointer flex items-center gap-1 h-full text-xl py-3 border-b border-gray-100 w-full">
                        {t('nav.about')}
                    </Link>

                    {/* Mobile Social Icons */}
                    <div className="flex items-center gap-4 py-6 border-b border-gray-100">
                        <a href="#" className="text-black hover:text-accent-gold transition-colors" aria-label="Instagram">
                            <InstagramIcon />
                        </a>
                        <a href="#" className="text-black hover:text-accent-gold transition-colors" aria-label="LinkedIn">
                            <LinkedInIcon />
                        </a>
                        <a href="#" className="text-black hover:text-accent-gold transition-colors" aria-label="TikTok">
                            <TikTokIcon />
                        </a>
                        <a href="#" className="text-black hover:text-accent-gold transition-colors" aria-label="Pinterest">
                            <PinterestIcon />
                        </a>
                    </div>

                    <button
                        onClick={() => {
                            setIsContactModalOpen(true);
                            setMobileMenuOpen(false);
                        }}
                        className="mt-8 bg-black text-white w-full py-4 text-xs uppercase tracking-widest font-bold shadow-xl"
                    >
                        {t('nav.enquire')}
                    </button>
                </div>
            </div>
        </>
    );
};

export default Navbar;