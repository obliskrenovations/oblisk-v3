import React from 'react';
import { AIContent } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
    return (
        <footer id="contact" className="bg-[#f5f5f5] text-black pt-24 pb-12 border-t border-gray-200 relative">
            <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-24">
                    <div className="col-span-1 md:col-span-4 lg:col-span-5">
                        <div className="mb-10">
                            <img 
                                src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisklogo.png" 
                                alt="Oblisk" 
                                className="h-12 w-auto mb-4 filter brightness-0" // Black logo
                            />
                            <p className="text-xs tracking-[0.3em] text-gray-500 mt-2 uppercase">
                                <AIContent>Interior Design & Renovation</AIContent>
                            </p>
                        </div>
                        <h2 className="font-display text-3xl mb-8"><AIContent>Contact Us</AIContent></h2>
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
                                <span className="group-hover:text-accent-gold transition-colors">Oxfordshire, United Kingdom<br/>Barcelona, Spain</span>
                            </li>
                        </ul>
                        
                        {/* Social Icons */}
                        <div className="flex gap-4 mt-10">
                            <a href="https://instagram.com/oblisk_renovations" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h5v-8.368c0-4.754 5.781-5.185 5.781 0v8.368h5v-9.141c0-6.199-6.635-6.141-8.457-2.983l-.356-1.874z"/></svg>
                            </a>
                        </div>
                    </div>
                    
                    <div className="hidden lg:block lg:col-span-3"></div>
                    
                    <div className="col-span-1 md:col-span-8 lg:col-span-4">
                        <h3 className="font-display text-lg mb-8 tracking-[0.1em] uppercase text-black"><AIContent>Stay Updated</AIContent></h3>
                        <p className="text-gray-500 font-light text-sm mb-6"><AIContent>Subscribe for design inspiration and company news.</AIContent></p>
                        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                placeholder="Your Email Address" 
                                className="bg-white border border-gray-300 text-black text-sm py-4 px-6 focus:ring-1 focus:ring-accent-gold focus:border-accent-gold placeholder-gray-400 outline-none transition-all"
                            />
                            <button type="submit" className="bg-black text-white text-xs uppercase tracking-[0.2em] font-bold py-4 hover:bg-accent-gold transition-colors"><AIContent>Subscribe</AIContent></button>
                        </form>
                    </div>
                </div>
                
                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-gray-500">
                    <p>&copy; 2026 Oblisk. All rights reserved.</p>
                    <div className="flex space-x-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-black transition-colors"><AIContent>Privacy Policy</AIContent></a>
                        <a href="#" className="hover:text-black transition-colors"><AIContent>Terms of Service</AIContent></a>
                        <a href="#" className="hover:text-black transition-colors"><AIContent>Sitemap</AIContent></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;