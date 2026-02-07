import React, { useState, useRef } from 'react';

interface BeforeAfterSliderProps {
    beforeImg: string;
    afterImg: string;
    beforeLabel?: string;
    afterLabel?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
    beforeImg,
    afterImg,
    beforeLabel = "BEFORE",
    afterLabel = "AFTER"
}) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (event: React.MouseEvent | React.TouchEvent | React.PointerEvent) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = 'touches' in event ? event.touches[0].clientX : (event as React.MouseEvent).clientX;
        const position = ((x - rect.left) / rect.width) * 100;

        if (position >= 0 && position <= 100) {
            setSliderPosition(position);
        }
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-video overflow-hidden cursor-ew-resize group shadow-2xl rounded-sm"
            onPointerMove={handleMove}
            onTouchMove={handleMove}
        >
            {/* After Image (Background) */}
            <img
                src={afterImg}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover select-none"
            />

            {/* Before Image (Clipping) */}
            <div
                className="absolute inset-0 w-full h-full overflow-hidden select-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <img
                    src={beforeImg}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-8 left-8 bg-black/50 backdrop-blur-md text-white px-4 py-1 text-[10px] tracking-[0.2em] font-bold">
                    {beforeLabel}
                </div>
            </div>

            <div className="absolute top-8 right-8 bg-gold backdrop-blur-md text-white px-4 py-1 text-[10px] tracking-[0.2em] font-bold">
                {afterLabel}
            </div>

            {/* Slider Line */}
            <div
                className="absolute inset-y-0 w-1 bg-white shadow-lg pointer-events-none group-hover:bg-gold transition-colors duration-300"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-xl border border-gray-100 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                    <div className="flex gap-1">
                        <div className="w-1 h-1 rounded-full bg-current"></div>
                        <div className="w-1 h-1 rounded-full bg-current"></div>
                        <div className="w-1 h-1 rounded-full bg-current"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
