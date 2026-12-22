import Globe from "react-globe.gl";
import Button from "../components/Button.jsx";
import { useState } from "react";

const About = () => {
    const [hasCopied, setHasCopied] = useState(false);
    const email = 'mobos7wla@gmail.com';

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setHasCopied(true);
            window.setTimeout(() => setHasCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${email}`;
        }
    };

    return (
        <section className="c-space my-20" id="about">
            <div className="grid xl:grid-cols-3 xl:grid-rows-3 md:grid-cols-2 grid-cols-1 gap-5 h-full">
                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/Myphoto.png" alt="Mohamad Refaai"
                             className="w-full sm:h-[276px] h-fit object-contain" />
                        <div>
                            <p className="grid-headtext">Hi, I'm Mohamad</p>
                            <p className="grid-subtext">
                                I'm a Computer Science student at Simon Fraser University and a software engineer intern at RV Tech. I enjoy building reliable systems, useful tools, and polished web experiences.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-span-1 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/CSS.png" alt="Technology illustration"
                             className="w-full sm:h-[276px] h-fit object-contain" />
                        <div>
                            <p className="grid-headtext">Tools I use</p>
                            <p className="grid-subtext">
                                Java, Python, TypeScript, JavaScript, C++, SQL, React, Spring Boot, PostgreSQL, AWS, Docker, and GitHub Actions.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-span-1 xl:row-span-4">
                    <div className="grid-container h-full flex flex-col justify-between">
                        <div className="flex-grow flex flex-col items-center">
                            <div className="rounded-3xl w-full sm:h-[326px] h-fit flex justify-center items-center">
                                <Globe
                                    height={280}
                                    width={280}
                                    backgroundColor="rgba(0,0,0,0)"
                                    backgroundImageOpacity={0.5}
                                    showAtmosphere
                                    showGraticules
                                    globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
                                    bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                                />
                            </div>
                            <div>
                                <p className="grid-headtext">
                                    Based in Burnaby, BC
                                </p>
                                <p className="grid-subtext">
                                    I'm based in Burnaby, British Columbia, and open to remote collaboration.
                                </p>
                            </div>
                        </div>

                        <div className="mt-10">
                            <a href="#contact" className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
                                <Button name="Contact Me" isBeam containerClass="w-full mt-10" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="xl:col-span-2 xl:row-span-3">
                    <div className="grid-container">
                        <img src="/assets/grid3.png" alt="grid-3"
                             className="w-full sm:h-[266px] h-fit object-contain" />
                        <div>
                            <p className="grid-headtext">Systems, data, and AI</p>
                            <p className="grid-subtext">
                                I like solving problems across the stack, from distributed services and optimization models to AI-powered tools and interactive interfaces.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="xl:col-span-1 xl:row-span-2">
                    <div className="grid-container">
                        <img src="/assets/grid4.png" alt="grid-4"
                             className="w-full md:h-[126px] sm:h-[276px] h-fit object-cover sm:object-top" />
                        <div className="space-y-2">
                            <p className="grid-subtext text-center">Contact me</p>
                            <button
                                type="button"
                                className="copy-container"
                                onClick={handleCopy}
                                aria-label={hasCopied ? 'Email copied' : `Copy ${email}`}
                            >
                                <img src={hasCopied ? '/assets/tick.svg' : '/assets/copy.svg'} alt="" aria-hidden="true" />
                                <span className="lg:text-2xl md:text-xl font-medium text-gray_gradient text-white">{email}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="xl:col-span-2 xl:row-span-2">
                    <div className="grid-container">
                        <p className="grid-headtext">Education</p>
                        <p className="text-white text-lg font-semibold">Simon Fraser University</p>
                        <p className="grid-subtext">Bachelor of Science in Computing Science · Expected December 2027</p>
                        <p className="grid-subtext">Relevant coursework: Machine Learning, Introduction to AI, Distributed Systems, Operating Systems, Database Systems, and Algorithms.</p>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default About;
