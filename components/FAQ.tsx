import React, { useState } from 'react';

const faqs = [
    {
        question: "What services do you offer at Oblisk?",
        answer: "At Oblisk, we offer a wide range of services, including home renovations, kitchen and bathroom remodeling, loft conversions, home extensions, structural alterations, and bespoke joinery. We specialise in transforming homes by creating spaces that are functional, stylish, and tailored to your needs. Our experienced team works with you through every stage of the process—from design to completion—ensuring that your vision is realised with precision and care."
    },
    {
        question: "How do I get started with my renovation project?",
        answer: "Getting started with your renovation project is easy! Simply contact us for an initial consultation. We’ll discuss your ideas, goals, and budget for the project, and from there, we can provide expert advice and guide you through the design and planning phases. Once you’re ready, we’ll provide a detailed quote, timeline, and project plan, and start work when you’re comfortable with everything."
    },
    {
        question: "Do I need planning permission for a home extension or loft conversion?",
        answer: "Planning permission may be required for certain home extensions or loft conversions, especially if the project involves significant structural changes, increases the footprint of your home, or alters the appearance. However, many smaller extensions can be carried out under permitted development rights. Our team will guide you through the planning process, ensuring all necessary permissions are secured, and we handle all the paperwork to keep things running smoothly."
    },
    {
        question: "Will you manage all aspects of my renovation project?",
        answer: "Yes, we manage all aspects of your renovation project. From initial design and obtaining planning permissions (if necessary) to the final construction and finishing touches, we ensure everything is handled efficiently. Our experienced team includes builders, and other specialists who work together to deliver a seamless and hassle-free experience, keeping you informed every step of the way."
    },
    {
        question: "Can I live in my home during the renovation process?",
        answer: "In most cases, it’s possible to live in your home during the renovation process, but there may be some temporary disruptions depending on the work being done. For projects that involve significant structural changes or extensions, there may be times when certain areas of your home are inaccessible. Our team will work to minimise disruption and keep the project as smooth as possible, providing clear communication and updates throughout the process."
    },
    {
        question: "Can I make changes to the project during the renovation process?",
        answer: "We understand that plans can evolve as the project progresses, and we’re happy to accommodate reasonable changes. However, it’s important to discuss any changes as early as possible to ensure they can be implemented without delaying the project or increasing costs. Our team will work with you to make adjustments while maintaining the quality and timeline of the renovation."
    }
];

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-surface-light dark:bg-surface-dark transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">Common Questions</span>
                    <h2 className="font-display text-3xl md:text-5xl text-black dark:text-white mb-6">Expertise & Process</h2>
                    <div className="h-[1px] w-24 bg-accent-gold mx-auto"></div>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-black/5 dark:border-white/10 bg-white dark:bg-black/40">
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex justify-between items-center p-6 md:p-8 text-left focus:outline-none group"
                            >
                                <span className={`font-display text-lg md:text-xl transition-colors duration-300 ${openIndex === index ? 'text-accent-gold' : 'text-black dark:text-white'}`}>
                                    {faq.question}
                                </span>
                                <span className={`material-symbols-outlined transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-accent-gold' : 'text-gray-400'}`}>
                                    keyboard_arrow_down
                                </span>
                            </button>
                            <div 
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="p-6 md:p-8 pt-0 text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;