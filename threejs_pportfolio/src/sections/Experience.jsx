import React from 'react'
import { workExperiences } from "../constants/index.js";

const Experience = () => {
    return (
        <section id="experience" className="c-space my-20 scroll-mt-24">
            <div className="w-full text-white-600">
                <h3 className="head-text mb-5">My Work Experience</h3>
                <div className="timeline">
                    {workExperiences.map(({ id, name, pos, icon, duration, title }, index) => {
                        const isLeft = index % 2 === 0;
                        return (
                            <div key={id} className="timeline-row group">
                                <div className="timeline-node col-start-1 md:col-start-2" aria-hidden="true">
                                    {icon ? <img src={icon} alt="" className="w-full h-full object-contain" /> : <span className="text-sm font-bold text-black-300">RV</span>}
                                </div>

                                <div className={`timeline-card ${isLeft ? 'timeline-card--left md:col-start-1' : 'timeline-card--right md:col-start-3'} col-start-2`}>
                                    <p className="text-xl font-bold text-white-800">{name}</p>
                                    <p className="text-sm text-white-600 mb-2">{pos}</p>
                                    <p className="text-sm text-white-600 mb-4 md:hidden">{duration}</p>
                                    <p className="text-sm leading-relaxed text-white-700 transition ease-in-out duration-500 group-hover:text-white">{title}</p>
                                </div>

                                <p className={`timeline-date ${isLeft ? 'md:col-start-3 md:text-left' : 'md:col-start-1 md:text-right'}`}>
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
