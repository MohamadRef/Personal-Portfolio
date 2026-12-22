import React from 'react'
import { Canvas } from "@react-three/fiber";
import { workExperiences } from "../constants/index.js";

const Experience = () => {
    return (
        <section id="experience" className="c-space my-20 scroll-mt-24">
            <div className="w-full text-white-600">
                <h3 className="head-text mb-5">My Work Experience</h3> {/* Added margin-bottom to create spacing */}
                <div className="work-content">
                    <div className="sm:py-10 py-5 sm:px-5 px-2.5">
                        {workExperiences.map(({ id, name, pos, icon, duration, title }) => (
                            <div key={id} className="work-content_container group">
                                <div className="flex flex-col h-full justify-start items-center py-2">
                                    <div className={`work-content_logo ${id === 1 ? 'work-content_logo_wide' : ''}`} aria-hidden="true">
                                        {icon ? <img src={icon} alt="" className="w-full h-full object-contain" /> : <span className="text-sm font-bold text-white">RV</span>}
                                    </div>
                                    <div className="work-content_bar"></div>
                                    <div className="sm:p-5 px-2.5 py-5">
                                        <p className="font-bold text-white-800">{name}</p>
                                        <p className="text-sm mb-5">{pos} · {duration}</p>
                                        <p className="group-hover:text-white transition ease-in-out duration-500">{title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Experience
