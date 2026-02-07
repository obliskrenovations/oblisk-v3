import React, { useEffect, useRef } from 'react';

const projects = [
    {
        title: "Loft Poblenou",
        category: "Industrial Chic",
        img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-boho.png"
    },
    {
        title: "Casa Pedralbes",
        category: "Luxury Living",
        img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-green.jpeg"
    },
    {
        title: "Villa Sarrià",
        category: "Minimalist Design",
        img: "https://togfaaephsoajmujgvqo.supabase.co/storage/v1/object/public/site-images/interior-white%201.jpg"
    },
    {
        title: "Apartamento Eixample",
        category: "Interior Design",
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpnpVcnOL4tzJvDK0X5C7hS5hYPWSArwE05OGi314X6FvDzC8LkGSAiFsGGV9K2mWlXfXRsRuRJ1y9b9StPxbVRQX16O0qTpY-IJfu_vRM3p-HIGR2h-MQYwJbdZ1_E_iQW7wmlh3iDwX2Y1QQ9YdWvHvPY0VxrZD7qxe2yv1j98Dk7frSNg8ubtKk4L3TwCdbMD5okeIWdmHS510uGCQsMOSZ_bIkXaM54z6yKBNcD6FmOZUIOVJzFI1O5AJtEOcNYmtBUGaMeDYO"
    }
];

const Portfolio: React.FC = () => {
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        observerRef.current = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observerRef.current?.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
            observerRef.current?.observe(el);
        });

        return () => observerRef.current?.disconnect();
    }, []);

    return (
        <section id="portfolio" className="bg-surface-light dark:bg-black transition-colors duration-300 pb-20">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {projects.map((project, idx) => (
                    // Added tabindex=0 and group-focus to handle mobile tap interactions properly
                    <div key={idx} tabIndex={0} className="group overflow-hidden h-[500px] md:h-[800px] relative cursor-pointer reveal-on-scroll outline-none">
                        <img 
                            src={project.img} 
                            alt={project.title} 
                            className="w-full h-full object-cover filter brightness-[0.9] md:brightness-[0.8] group-hover:brightness-100 group-focus:brightness-100 group-hover:scale-110 group-focus:scale-110 transition-all duration-[1.5s] ease-in-out"
                        />
                        <div className="absolute inset-0 bg-black/30 md:bg-black/20 opacity-100 md:opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-12">
                            <p className="text-accent-gold text-xs tracking-[0.2em] uppercase mb-2 transform md:translate-y-4 group-hover:translate-y-0 group-focus:translate-y-0 transition-transform duration-500 delay-75">
                                {project.category}
                            </p>
                            <h3 className="text-white font-display text-2xl md:text-3xl transform md:translate-y-4 group-hover:translate-y-0 group-focus:translate-y-0 transition-transform duration-500 delay-100">
                                {project.title}
                            </h3>
                        </div>
                    </div>
                ))}
             </div>
             
             <div className="text-center pt-16">
                <a href="#" className="inline-block border-b border-black dark:border-white text-black dark:text-white pb-1 text-xs tracking-[0.2em] uppercase hover:text-accent-gold hover:border-accent-gold transition-all duration-300">
                    Ver todos los proyectos
                </a>
            </div>
        </section>
    );
};

export default Portfolio;