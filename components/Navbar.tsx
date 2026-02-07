import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import ContactModal from './ContactModal';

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

        const isHomePage = location.pathname === '/';

        if (isHomePage) {
            const element = document.getElementById(targetId);
            if (element) {
                // Offset for fixed header
                const headerOffset = 100;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        } else {
            navigate(`/#${targetId}`);
        }
    };

    const navLinkClasses = "relative text-xs font-bold tracking-widest uppercase text-black hover:text-accent-gold transition-colors duration-300 cursor-pointer flex items-center gap-1 h-full";

    return (
        <>
            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
            <nav
                className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 shadow-sm py-4' : 'bg-white/90 py-6 md:py-8'} backdrop-blur-md`}
                aria-label="Main Navigation"
            >
                <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center gap-4 z-50">
                            <Link to="/" className="flex items-center" aria-label="Oblisk Home" onClick={() => setMobileMenuOpen(false)}>
                                <img
                                    src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png"
                                    alt="Oblisk Renovations Logo"
                                    className="h-10 md:h-12 w-auto transition-all duration-300 filter brightness-0" // Force black logo
                                />
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex space-x-10 items-center h-full">
                            <Link to="/" className={navLinkClasses}>
                                {t('nav.home')}
                            </Link>

                            <Link to="/renovations" className={navLinkClasses}>
                                {t('nav.renovations')}
                            </Link>

                            {/* Services Dropdown - Keep as button for now if it's a mega menu, or link to /services */}
                            <div className="group relative h-full flex items-center">
                                <Link to="/services" className={navLinkClasses}>
                                    {t('nav.services')}
                                    <span className="material-symbols-outlined text-[16px]">expand_more</span>
                                </Link>
                                <div className="absolute top-full left-0 w-64 bg-white shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pt-2">
                                    <div className="flex flex-col py-2">
                                        {[
                                            { name: t('nav.kitchens'), id: 'kitchens' },
                                            { name: t('nav.bathrooms'), id: 'bathrooms' },
                                            { name: t('nav.structural'), id: 'structural' },
                                            { name: t('nav.newBuild'), id: 'new-build' }
                                        ].map((item) => (
                                            <Link
                                                key={item.id}
                                                to={`/services#${item.id}`}
                                                className="text-left px-6 py-3 text-xs uppercase tracking-widest text-gray-600 hover:text-accent-gold hover:bg-gray-50 transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <Link to="/blog" className={navLinkClasses}>
                                {t('nav.blog')}
                            </Link>

                            <Link to="/about" className={navLinkClasses}>
                                {t('nav.about')}
                            </Link>
                        </div>

                        {/* Right Side Actions */}
                        <div className="hidden lg:flex items-center gap-6">
                            {/* Language Selector */}
                            <div className="relative group">
                                <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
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
                                className="text-black text-xs font-bold uppercase border border-black px-2 py-1 rounded-sm"
                            >
                                {language}
                            </button>

                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="text-black hover:text-accent-gold transition-colors focus:outline-none p-2"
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
                    <Link to="/" onClick={() => setMobileMenuOpen(false)} className={`${navLinkClasses} text-xl py-3 border-b border-gray-100 w-full`}>
                        {t('nav.home')}
                    </Link>
                    <Link to="/renovations" onClick={() => setMobileMenuOpen(false)} className={`${navLinkClasses} text-xl py-3 border-b border-gray-100 w-full`}>
                        {t('nav.renovations')}
                    </Link>

                    {/* Mobile Services Accordion */}
                    <div className="border-b border-gray-100">
                        <button
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            className={`${navLinkClasses} text-xl py-3 w-full flex justify-between`}
                        >
                            {t('nav.services')}
                            <span className={`material-symbols-outlined transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`}>expand_more</span>
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? 'max-h-64' : 'max-h-0'}`}>
                            <div className="flex flex-col pl-4 pb-4 space-y-3">
                                {[
                                    { name: t('nav.kitchens'), id: 'kitchens' },
                                    { name: t('nav.bathrooms'), id: 'bathrooms' },
                                    { name: t('nav.structural'), id: 'structural' },
                                    { name: t('nav.newBuild'), id: 'new-build' }
                                ].map((item) => (
                                    <Link
                                        key={item.id}
                                        to={`/services#${item.id}`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-left text-sm uppercase tracking-widest text-gray-500 hover:text-accent-gold"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className={`${navLinkClasses} text-xl py-3 border-b border-gray-100 w-full`}>
                        {t('nav.blog')}
                    </Link>
                    <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={`${navLinkClasses} text-xl py-3 border-b border-gray-100 w-full`}>
                        {t('nav.about')}
                    </Link>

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