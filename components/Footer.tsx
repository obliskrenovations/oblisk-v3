import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

// SVG Icons
const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

const TikTokIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
);

const PinterestIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
);

const Footer: React.FC = () => {
    const { t, language } = useLanguage();

    return (
        <footer id="contact" className="bg-[#f5f5f5] text-black pt-24 pb-12 border-t border-gray-200 relative">
            <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-24">
                    <div className="col-span-1 md:col-span-4 lg:col-span-5">
                        <div className="mb-10">
                            <img
                                src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png"
                                alt="Oblisk"
                                className="h-12 w-auto mb-4 filter brightness-0"
                            />
                            <p className="text-xs tracking-[0.3em] text-gray-500 mt-2 uppercase">
                                {t('footer.tagline')}
                            </p>
                        </div>
                        <h2 className="font-display text-3xl mb-8">{t('nav.contact')}</h2>
                        <ul className="space-y-6 text-sm font-light text-gray-600">
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                    <span className="material-symbols-outlined text-white font-thin text-sm">mail</span>
                                </div>
                                <span className="group-hover:text-accent-gold transition-colors">oblisk.renovations@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <div className="w-8 h-8 rounded-full flex items-center justify-center border border-black/10 bg-white group-hover:border-accent-gold transition-colors">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-black group-hover:text-accent-gold transition-colors">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                    </svg>
                                </div>
                                <a href="https://wa.me/34656340330" target="_blank" rel="noopener noreferrer" className="group-hover:text-accent-gold transition-colors">+34 656 340 330</a>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <span className="material-symbols-outlined text-black font-thin group-hover:text-accent-gold transition-colors">location_on</span>
                                <span className="group-hover:text-accent-gold transition-colors">Oxfordshire, United Kingdom<br />Barcelona, Spain</span>
                            </li>
                        </ul>

                        {/* Social Icons */}
                        <div className="flex gap-3 mt-10">
                            <p className="text-xs uppercase tracking-widest text-gray-400 mr-2">{t('footer.social.followUs')}</p>
                            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group" aria-label="Instagram">
                                <InstagramIcon />
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group" aria-label="LinkedIn">
                                <LinkedInIcon />
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group" aria-label="TikTok">
                                <TikTokIcon />
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group" aria-label="Pinterest">
                                <PinterestIcon />
                            </a>
                        </div>
                    </div>

                    <div className="hidden lg:block lg:col-span-3"></div>

                    <div className="col-span-1 md:col-span-8 lg:col-span-4">
                        <h3 className="font-display text-lg mb-8 tracking-[0.1em] uppercase text-black">Stay Updated</h3>
                        <p className="text-gray-500 font-light text-sm mb-6">Subscribe for design inspiration and company news.</p>
                        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your Email Address"
                                className="bg-white border border-gray-300 text-black text-sm py-4 px-6 focus:ring-1 focus:ring-accent-gold focus:border-accent-gold placeholder-gray-400 outline-none transition-all"
                            />
                            <button type="submit" className="bg-black text-white text-xs uppercase tracking-[0.2em] font-bold py-4 hover:bg-accent-gold transition-colors">Subscribe</button>
                        </form>

                        {/* Oblisk Suite Button */}
                        <div className="mt-12 pt-8 border-t border-gray-200">
                            <h4 className="text-xs uppercase tracking-widest text-gray-400 mb-4">{t('footer.suite.desc')}</h4>
                            <Link
                                to="/suite"
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white px-8 py-4 text-xs uppercase tracking-widest font-bold hover:from-accent-gold hover:to-yellow-600 transition-all duration-300 shadow-lg group"
                            >
                                <span className="material-symbols-outlined text-lg">dashboard</span>
                                {t('footer.suite')}
                                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-gray-500">
                    <p>&copy; 2026 {t('footer.rights')}</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-black transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;