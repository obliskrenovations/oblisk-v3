import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useLocation, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import { useLanguage } from './contexts/LanguageContext';

// Lazy Load Language-Specific Home Pages
const HomeEn = lazy(() => import('./src/pages/HomeEn'));
const HomeEs = lazy(() => import('./src/pages/HomeEs'));
const HomeCa = lazy(() => import('./src/pages/HomeCa'));

// Lazy Load Section Pages (share SEO from SeoHead)
const RenovationsPage = lazy(() => import('./src/pages/RenovationsPage'));
const ServicesPage = lazy(() => import('./src/pages/ServicesPage'));
const BlogPage = lazy(() => import('./src/pages/BlogPage'));
const AboutPage = lazy(() => import('./src/pages/AboutPage'));

const App: React.FC = () => {
  useEffect(() => {
    // Force Light Mode
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('theme');
  }, []);

  const location = useLocation();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Hide FABs on ads landing pages
  const isAdsPage = location.pathname.includes('presupuesto') || location.pathname.includes('quote');

  const openWhatsApp = () => {
    window.open("https://wa.me/34656340330", "_blank");
  };

  const openInstagram = () => window.open("https://instagram.com/oblisk_renovations", "_blank");

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-white text-black font-body">
        <Navbar />

        <Suspense fallback={<div className="h-screen flex items-center justify-center"><span className="text-xl text-gray-500">Loading Oblisk...</span></div>}>
          <Routes>
            {/* Default redirect to English */}
            <Route path="/" element={<Navigate to="/en" replace />} />

            {/* Language-prefixed Home Pages */}
            <Route path="/en" element={<HomeEn />} />
            <Route path="/en/*" element={<HomeEn />} />
            <Route path="/es" element={<HomeEs />} />
            <Route path="/es/*" element={<HomeEs />} />
            <Route path="/ca" element={<HomeCa />} />
            <Route path="/ca/*" element={<HomeCa />} />

            {/* Section Pages (English by default, can extend per lang) */}
            <Route path="/en/renovations" element={<RenovationsPage />} />
            <Route path="/es/renovations" element={<RenovationsPage />} />
            <Route path="/ca/renovations" element={<RenovationsPage />} />

            <Route path="/en/services" element={<ServicesPage />} />
            <Route path="/es/services" element={<ServicesPage />} />
            <Route path="/ca/services" element={<ServicesPage />} />

            <Route path="/en/blog" element={<BlogPage />} />
            <Route path="/es/blog" element={<BlogPage />} />
            <Route path="/ca/blog" element={<BlogPage />} />

            <Route path="/en/about" element={<AboutPage />} />
            <Route path="/es/about" element={<AboutPage />} />
            <Route path="/ca/about" element={<AboutPage />} />

            {/* Fallback legacy routes (redirect to English) */}
            <Route path="/renovations" element={<Navigate to="/en/renovations" replace />} />
            <Route path="/services" element={<Navigate to="/en/services" replace />} />
            <Route path="/blog" element={<Navigate to="/en/blog" replace />} />
            <Route path="/about" element={<Navigate to="/en/about" replace />} />
          </Routes>
        </Suspense>

        <Footer />
        <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />

        {!isAdsPage && (
          <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-40 animate-fade-in-up">
            {/* Email FAB */}
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-black border border-gray-100 group"
              title="Contact Oblisk"
            >
              <span className="material-symbols-outlined group-hover:text-accent-gold transition-colors">mail</span>
            </button>
            {/* Instagram FAB */}
            <button
              onClick={openInstagram}
              className="w-12 h-12 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              title="Follow Oblisk on Instagram"
            >
              <span className="material-symbols-outlined text-white">photo_camera</span>
            </button>
            {/* WhatsApp FAB */}
            <button
              onClick={openWhatsApp}
              className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              title="Chat with Oblisk on WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </HelmetProvider>
  );
};

export default App;