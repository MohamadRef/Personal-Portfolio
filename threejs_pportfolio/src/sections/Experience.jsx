import React, { useEffect, useRef, useState } from 'react'
import { workExperiences } from "../constants/index.js";

const Experience = () => {
    const rowRefs = useRef([]);
    const [revealed, setRevealed] = useState({});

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

    return (
        <section id="experience" className="c-space my-20 scroll-mt-24">
            <div className="w-full text-white-600">
                <h3 className="head-text mb-5">My Work Experience</h3>
                <div className="timeline">
                    {workExperiences.map(({ id, name, pos, icon, duration, title }, index) => {
                        const isLeft = index % 2 === 0;
                        const isRevealed = !!revealed[id];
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

                                <div className={`timeline-card ${isLeft ? 'timeline-card--left md:col-start-1' : 'timeline-card--right md:col-start-3'} col-start-2`}>
                                    <p className="text-xl font-bold text-white-800">{name}</p>
                                    <p className="text-sm text-white-600 mb-2">{pos}</p>
                                    <p className="text-sm text-white-600 mb-4 md:hidden">{duration}</p>
                                    <p className="text-sm leading-relaxed text-white-700 transition ease-in-out duration-500 group-hover:text-white">{title}</p>
                                </div>

                                <p className={`timeline-date ${isLeft ? 'md:col-start-3 md:justify-start' : 'md:col-start-1 md:justify-end'}`}>
                                    {duration}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
export default Experience
