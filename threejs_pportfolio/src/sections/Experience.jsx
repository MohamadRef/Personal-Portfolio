import React, { useEffect, useRef, useState } from 'react'
import { workExperiences } from "../constants/index.js";

const Experience = () => {
    const rowRefs = useRef([]);
    const [revealed, setRevealed] = useState({});
    const [selectedExperience, setSelectedExperience] = useState(null);

    useEffect(() => {
        const rows = rowRefs.current.filter(Boolean);

        // Without IntersectionObserver (or with reduced motion), show everything right away.
        const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (!('IntersectionObserver' in window) || reduceMotion) {
            setRevealed(Object.fromEntries(workExperiences.map(({ id }) => [id, true])));
            return;
        }

        const timers = [];
        const observer = new IntersectionObserver(
            (entries) => {
                // Reveal the rows that just came into view one after another, top to bottom.
                const ready = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => rows.indexOf(a.target) - rows.indexOf(b.target));

                ready.forEach((entry, i) => {
                    const id = Number(entry.target.dataset.id);
                    observer.unobserve(entry.target);
                    timers.push(setTimeout(() => {
                        setRevealed((prev) => ({ ...prev, [id]: true }));
                    }, i * 180));
                });
            },
            { threshold: 0.25, rootMargin: '0px 0px -8% 0px' }
        );

        rows.forEach((row) => observer.observe(row));
        return () => {
            observer.disconnect();
            timers.forEach(clearTimeout);
        };
    }, []);

    useEffect(() => {
        if (!selectedExperience) return undefined;

        const closeOnEscape = (event) => {
            if (event.key === 'Escape') setSelectedExperience(null);
        };

        document.addEventListener('keydown', closeOnEscape);
        return () => document.removeEventListener('keydown', closeOnEscape);
    }, [selectedExperience]);

    return (
        <section id="experience" className="c-space my-20 scroll-mt-24">
            <div className="w-full text-white-600">
                <h3 className="head-text mb-5">My Work Experience</h3>
                <div className="timeline">
                    {workExperiences.map((experience, index) => {
                        const { id, name, pos, icon, duration, title } = experience;
                        const isLeft = index % 2 === 0;
                        const isRevealed = !!revealed[id];
                        const preview = title.length > 135 ? `${title.slice(0, 135).trimEnd()}…` : title;
                        return (
                            <div
                                key={id}
                                data-id={id}
                                ref={(el) => (rowRefs.current[index] = el)}
                                className={`timeline-row group ${isRevealed ? 'is-revealed' : ''}`}
                            >
                                <div className="timeline-node col-start-1 md:col-start-2" aria-hidden="true">
                                    {icon ? <img src={icon} alt="" className="w-full h-full object-contain" /> : <span className="text-sm font-bold text-black-300">RV</span>}
                                </div>

                                <button
                                    type="button"
                                    className={`timeline-card cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${isLeft ? 'timeline-card--left md:col-start-1' : 'timeline-card--right md:col-start-3'} col-start-2`}
                                    onClick={() => setSelectedExperience(experience)}
                                    aria-haspopup="dialog"
                                    aria-label={`View details for ${pos} at ${name}`}
                                >
                                    <span className="block text-xl font-bold text-white-800">{name}</span>
                                    <span className="block text-sm text-white-600 mb-2">{pos}</span>
                                    <span className="block text-sm text-white-600 mb-4 md:hidden">{duration}</span>
                                    <span className="block text-sm leading-relaxed text-white-700 transition ease-in-out duration-500 group-hover:text-white">{preview}</span>
                                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white-800">View experience details <span aria-hidden="true">↗</span></span>
                                </button>

                                <p className={`timeline-date ${isLeft ? 'md:col-start-3 md:justify-start' : 'md:col-start-1 md:justify-end'}`}>
                                    {duration}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
            {selectedExperience && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) setSelectedExperience(null);
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="experience-dialog-title"
                        className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-black-200 p-6 text-white shadow-2xl sm:p-8"
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedExperience(null)}
                            className="absolute right-4 top-4 rounded-full px-3 py-2 text-white-600 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                            aria-label="Close experience details"
                        >
                            ✕
                        </button>
                        <div className="mb-6 flex items-center gap-4 pr-10">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/70 bg-white p-2">
                                {selectedExperience.icon ? (
                                    <img src={selectedExperience.icon} alt="" className="h-full w-full object-contain" />
                                ) : (
                                    <span className="text-sm font-bold text-black">RV</span>
                                )}
                            </div>
                            <div>
                                <h4 id="experience-dialog-title" className="text-xl font-bold text-white sm:text-2xl">{selectedExperience.name}</h4>
                                <p className="mt-1 text-white-600">{selectedExperience.pos}</p>
                                <p className="mt-1 text-sm text-white-600">{selectedExperience.duration}</p>
                            </div>
                        </div>
                        <div className="border-t border-white/10 pt-5">
                            <h5 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white-600">Experience details</h5>
                            {selectedExperience.details?.length ? (
                                <ul className="space-y-3 pl-5 text-white-800">
                                    {selectedExperience.details.map((detail) => (
                                        <li key={detail} className="list-disc leading-relaxed">{detail}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="leading-relaxed text-white-800">{selectedExperience.title}</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}
export default Experience
