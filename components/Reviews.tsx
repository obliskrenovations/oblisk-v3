import React from 'react';

const reviews = [
    {
        text: "I was not disappointed as their workmanship was second to none. I myself am fickle and they listened to all my requirements and suggested better solutions. I have no hesitation in recommending them. Thanks again.",
        author: "Customer in Bampton",
        location: "Bampton"
    },
    {
        text: "I used Oblisk for the renovation of my property over a six month period. They have been excellent and I feel very lucky to have found such a great company to work with on something that was way out of my comfort zone.",
        author: "Customer in Oxford",
        location: "Oxford"
    },
    {
        text: "We've just had the great pleasure of having Oblisk Renovations complete a complete bathroom refit. From start to finish the team did what they say they would, communicated promptly, and delivered an excellent result.",
        author: "Customer in Oxford",
        location: "Oxford"
    },
    {
        text: "Reliable and excellent standard of work! Oblisk arrived the day they said they would, were friendly and tidy, completed the job as agreed and impressively to time. Highly recommended!",
        author: "Customer in Witney",
        location: "Witney"
    },
    {
        text: "I very much recommend Oblisk. The work on my house carried out by their team included joinery, floor boards, plastering, internal renovations, and external wall and roof repair. It was high quality and they provided excellent advice.",
        author: "Customer in Eynsham",
        location: "Eynsham"
    },
    {
        text: "I had my kitchen renovated, my conservatory repaired and a door frame repaired and in all cases the work was completed to a very high standard and on time. The painters, carpenters and plumbers we all very pleasant and skilled.",
        author: "Customer in Cumnor",
        location: "Cumnor"
    },
    {
        text: "The whole team from the start to end was what you would expect from a reputable business. We are very pleased!",
        author: "Customer in Abingdon",
        location: "Abingdon"
    }
];

const Reviews: React.FC = () => {
    return (
        <section className="py-24 bg-background-light dark:bg-background-dark border-y border-black/5 dark:border-white/5 overflow-hidden">
            <div className="max-w-[1920px] mx-auto px-6 lg:px-12 mb-16 text-center">
                <span className="text-accent-gold text-xs tracking-[0.3em] uppercase mb-4 block">Testimonials</span>
                <h2 className="font-display text-3xl md:text-5xl text-black dark:text-white">Happy Customers</h2>
            </div>

            {/* Scrolling Container */}
            <div className="relative w-full">
                <div className="flex gap-6 overflow-x-auto pb-8 px-6 lg:px-12 snap-x snap-mandatory scrollbar-hide">
                    {reviews.map((review, idx) => (
                        <div 
                            key={idx} 
                            className="snap-center shrink-0 w-[85vw] md:w-[450px] bg-surface-light dark:bg-[#111] border border-black/5 dark:border-white/10 p-8 md:p-10 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex text-accent-gold mb-6">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span key={star} className="material-symbols-outlined text-sm">star</span>
                                    ))}
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 font-serif italic text-lg leading-relaxed mb-6">
                                    "{review.text}"
                                </p>
                            </div>
                            <div className="border-t border-black/5 dark:border-white/10 pt-6">
                                <p className="font-display text-black dark:text-white uppercase tracking-widest text-xs">
                                    {review.author}
                                </p>
                                <p className="text-xs text-accent-gold mt-1 uppercase tracking-wider">{review.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="text-center mt-8 text-gray-400 text-xs tracking-widest uppercase">
                Swipe to read more
            </div>
        </section>
    );
};

export default Reviews;