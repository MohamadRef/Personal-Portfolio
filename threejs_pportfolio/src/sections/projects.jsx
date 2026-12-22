import { myProjects } from "../constants/index.js";
import { useState } from "react";

const projectCount = myProjects.length;

const Projects = () => {
    const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

    // Updated to reflect the correct selected project based on the index
    const currentProject = myProjects[selectedProjectIndex];

    const handleNavigation = (direction) => {
        setSelectedProjectIndex((prevState) => {
            if (direction === 'left') {
                return prevState === 0 ? projectCount - 1 : prevState - 1;
            } else {
                return prevState === projectCount - 1 ? 0 : prevState + 1;
            }
        });
    };

    return (
        <section id="projects" className="c-space my-20 scroll-mt-24">
            <p className="head-text">My Projects</p>
            <div className="grid grid-cols-1 mt-12 gap-5 w-full">
                <div className="max-w-5xl mx-auto w-full flex flex-col gap-5 relative sm:p-10 py-10 px-5 shadow-2xl shadow-black-200">
                    <div className="absolute top-0 right-0">
                        <img src={currentProject.spotlight} alt="" aria-hidden="true"
                             className="w-full h-96 object-cover rounded-xl" />
                    </div>
                    <div className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg" style={currentProject.logoStyle}>
                        <img src={currentProject.logo} alt="logo" className="w-10 h-10 shadow-sm" />
                    </div>
                    <div aria-live="polite" className="flex flex-col gap-5 text-white-600 my-5">
                        <p className="text-white text-2xl font-semibold animatedText">{currentProject.title}</p>
                        <p className="animatedText">{currentProject.desc}</p>
                        <p className="animatedText">{currentProject.subdesc}</p>
                    </div>
                    <div className="flex items-center justify-between flex-wrap gap-5">
                        <div className="flex flex-wrap items-center gap-2">
                            {currentProject.tags.map((tag) => (
                                <span key={tag.id} className="tech-tag">
                                    {tag.name}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-7">
                        <a href={currentProject.href} target="_blank" rel="noopener noreferrer" className="project-link">
                            View project on GitHub <span aria-hidden="true">↗</span>
                        </a>
                        <div className="flex gap-3">
                            <button type="button" aria-label="Previous project" className="arrow-btn" onClick={() => handleNavigation('left')}>
                                <img src="/assets/left-arrow.png" alt="" className="w-4 h-4" />
                            </button>
                            <button type="button" aria-label="Next project" className="arrow-btn" onClick={() => handleNavigation('right')}>
                                <img src="/assets/right-arrow.png" alt="" className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
