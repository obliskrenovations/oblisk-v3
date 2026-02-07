
import React, { useEffect, useRef } from 'react';

const FadeSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
    const domRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.1 });

        const current = domRef.current;
        if (current) observer.observe(current);

        return () => {
            if (current) observer.unobserve(current);
        };
    }, []);

    return (
        <div ref={domRef} className={`fade-up-element ${className}`}>
            {children}
        </div>
    );
};

export default FadeSection;
