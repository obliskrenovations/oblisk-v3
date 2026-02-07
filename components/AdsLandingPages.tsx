import React, { useState } from 'react';
import SEO from './SEO';
import { CheckCircle2, Loader2, Send } from 'lucide-react';

interface AdsLandingPageProps {
    lang: 'EN' | 'ES';
}

const AdsLandingPages: React.FC<AdsLandingPageProps> = ({ lang }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1500);
    };

    const content = {
        EN: {
            title: "Oblisk Renovations | Get Online Home Renovation Quote",
            description: "Oblisk provides premium home renovation services in Barcelona and Oxfordshire. Fill the form and we'll contact you within 24 hours.",
            h1: "Get Your Dream Home Renovation",
            p: "Oblisk provides premium home renovation services in Barcelona and Oxfordshire. Fill the form and we'll contact you within 24 hours.",
            namePlace: "Your Name",
            emailPlace: "Your Email",
            phonePlace: "Phone Number",
            btn: "Get Quote",
            success: "Thank you! We'll be in touch shortly."
        },
        ES: {
            title: "Oblisk Reformas | Solicitar Presupuesto de Reforma",
            description: "Oblisk ofrece servicios de reformas de hogar de alta calidad en Barcelona y Oxfordshire. Completa el formulario y te contactaremos en 24 horas.",
            h1: "Consigue la Reforma de Tu Hogar",
            p: "Oblisk ofrece servicios de reformas de hogar de alta calidad en Barcelona y Oxfordshire. Completa el formulario y te contactaremos en 24 horas.",
            namePlace: "Tu Nombre",
            emailPlace: "Tu Email",
            phonePlace: "Teléfono",
            btn: "Solicitar Presupuesto",
            success: "¡Gracias! Nos pondremos en contacto pronto."
        }
    };

    const t = content[lang];

    return (
        <div className="min-h-screen bg-[#545e46] font-sans selection:bg-white selection:text-[#545e46]">
            <SEO
                title={t.title}
                description={t.description}
                canonical={`https://www.oblisk.us/${lang.toLowerCase()}/landing`}
                lang={lang === 'EN' ? 'en-gb' : 'es-es'}
            />

            {/* Simple Header */}
            <header className="py-6 px-4 md:px-8 border-b border-white/10 bg-[#545e46]/95 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex justify-center">
                    <img
                        src="https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/oblisk-renovations_logo.jpg"
                        alt="OBLISK Logo"
                        className="h-12 w-auto object-contain brightness-110"
                    />
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 py-16 md:py-24">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Content Section */}
                    <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                        <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                            {t.h1}
                        </h1>
                        <p className="text-lg text-white/80 leading-relaxed font-light">
                            {t.p}
                        </p>
                        <div className="flex flex-col gap-4">
                            {[
                                lang === 'EN' ? "Premium Craftsmanship" : "Artesanía Premium",
                                lang === 'EN' ? "Expert Project Management" : "Gestión de Proyectos Experta",
                                lang === 'EN' ? "Bespoke Design Solutions" : "Soluciones de Diseño a Medida"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-white/90">
                                    <CheckCircle2 className="text-white" size={20} />
                                    <span className="font-medium tracking-wide">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 animate-in fade-in slide-in-from-right duration-1000">
                        {isSubmitted ? (
                            <div className="text-center py-12 space-y-4 animate-in zoom-in duration-500">
                                <div className="w-16 h-16 bg-[#545e46]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 size={32} className="text-[#545e46]" />
                                </div>
                                <h2 className="text-2xl font-serif text-gray-900">{t.success}</h2>
                                <p className="text-gray-500">{lang === 'EN' ? "One of our specialists will reach out to you." : "Uno de nuestros especialistas se pondrá en contacto."}</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold tracking-widest text-gray-400 uppercase">{lang === 'EN' ? "Full Name" : "Nombre Completo"}</label>
                                    <input
                                        type="text"
                                        name={lang === 'EN' ? "name" : "nombre"}
                                        placeholder={t.namePlace}
                                        required
                                        className="w-full px-4 py-4 bg-gray-50 border-transparent border-b-2 border-b-gray-200 focus:border-b-[#545e46] focus:bg-white outline-none transition-all duration-300 text-gray-900 rounded-t-lg"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold tracking-widest text-gray-400 uppercase">{lang === 'EN' ? "Email" : "Correo"}</label>
                                    <input
                                        type="email"
                                        name={lang === 'EN' ? "email" : "correo"}
                                        placeholder={t.emailPlace}
                                        required
                                        className="w-full px-4 py-4 bg-gray-50 border-transparent border-b-2 border-b-gray-200 focus:border-b-[#545e46] focus:bg-white outline-none transition-all duration-300 text-gray-900 rounded-t-lg"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold tracking-widest text-gray-400 uppercase">{lang === 'EN' ? "Phone" : "Teléfono"}</label>
                                    <input
                                        type="text"
                                        name={lang === 'EN' ? "phone" : "telefono"}
                                        placeholder={t.phonePlace}
                                        className="w-full px-4 py-4 bg-gray-50 border-transparent border-b-2 border-b-gray-200 focus:border-b-[#545e46] focus:bg-white outline-none transition-all duration-300 text-gray-900 rounded-t-lg"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-charcoal text-white py-5 rounded-lg font-bold tracking-[0.2em] uppercase hover:bg-[#545e46] transform hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-gray-300 disabled:opacity-70 flex items-center justify-center gap-3 mt-4"
                                >
                                    {isSubmitting ? (
                                        <Loader2 className="animate-spin" size={20} />
                                    ) : (
                                        <>
                                            <span>{t.btn}</span>
                                            <Send size={18} />
                                        </>
                                    )}
                                </button>
                                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest mt-6">
                                    {lang === 'EN' ? "Premium Service • Expert Team • Quality Guaranteed" : "Servicio Premium • Equipo Experto • Calidad Garantizada"}
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </main>

            <footer className="py-12 bg-[#545e46] border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-sm text-white/40 tracking-widest uppercase">
                        © {new Date().getFullYear()} OBLISK. ALL RIGHTS RESERVED.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default AdsLandingPages;
