import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Lang } from '../SiteComponents';

interface NavigationProps {
    lang: Lang;
    onLangSwitch: (lang: Lang) => void;
    isStudioPage?: boolean;
    isFullHero?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ lang, onLangSwitch, isStudioPage = false, isFullHero = false }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = {
        EN: [
            { label: 'HOME', path: '/' },
            { label: 'SERVICES', path: '/services' },
            { label: 'ABOUT US', path: '/about' },
            { label: 'RENOVATIONS', path: '/renovations' },
            { label: 'KITCHENS', path: '/kitchens' },
            { label: 'BATHROOMS', path: '/bathrooms' },
            { label: 'CONTACT', path: '/contact' }
        ],
        ES: [
            { label: 'INICIO', path: '/' },
            { label: 'SERVICIOS', path: '/services' },
            { label: 'SOBRE NOSOTROS', path: '/about' },
            { label: 'REFORMAS', path: '/renovations' },
            { label: 'COCINAS', path: '/kitchens' },
            { label: 'BAÑOS', path: '/bathrooms' },
            { label: 'CONTACTO', path: '/contact' }
        ],
        CA: [
            { label: 'INICI', path: '/' },
            { label: 'SERVEIS', path: '/services' },
            { label: 'SOBRE NOSALTRES', path: '/about' },
            { label: 'REFORMES', path: '/renovations' },
            { label: 'CUINES', path: '/kitchens' },
            { label: 'BANYS', path: '/bathrooms' },
            { label: 'CONTACTE', path: '/contact' }
        ]
    };

    const currentNav = navItems[lang];
    const isWhiteMode = (isStudioPage || isFullHero) && !scrolled;

    const textColor = isWhiteMode ? 'text-white' : 'text-gray-800';
    const bgColor = scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-8';

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${bgColor}`}>
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
                <Link to="/" className="flex items-center">
                    <img
                        src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png"
                        alt="OBLISK"
                        className={`h-8 md:h-10 w-auto object-contain transition-all duration-500 ${isWhiteMode ? 'brightness-0 invert' : ''}`}
                    />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-8">
                    <div className="flex gap-6">
                        {currentNav.map(item => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-[11px] font-bold uppercase tracking-[0.15em] hover:opacity-100 transition-opacity ${location.pathname === item.path ? 'opacity-100' : 'opacity-40'} ${textColor}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    <div className={`flex gap-4 text-[10px] font-bold tracking-widest ${textColor}`}>
                        {['EN', 'ES', 'CA'].map(l => (
                            <button
                                key={l}
                                onClick={() => onLangSwitch(l as Lang)}
                                className={`${lang === l ? 'opacity-100 border-b border-current' : 'opacity-40 hover:opacity-100'} transition-all`}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`lg:hidden p-2 transition-colors ${textColor}`}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {
                menuOpen && (
                    <div className="lg:hidden fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 animate-in fade-in duration-300">
                        <button onClick={() => setMenuOpen(false)} className="absolute top-8 right-8 text-black">
                            <X size={32} />
                        </button>
                        {currentNav.map(item => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMenuOpen(false)}
                                className="text-2xl font-serif text-black uppercase tracking-widest"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="flex justify-center gap-6 text-sm font-sans font-bold tracking-widest text-gray-900 mt-2">
                            {['EN', 'ES', 'CA'].map(l => (
                                <button
                                    key={l}
                                    onClick={() => { onLangSwitch(l as Lang); setMenuOpen(false); }}
                                    className={`${lang === l ? 'opacity-100 border-b-2 border-black' : 'opacity-40'} transition-all`}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>
                    </div>
                )
            }
        </nav >
    );
};
