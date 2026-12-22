import React from 'react'

const Footer = () => {
    return (
        <footer className="c-space pt-7 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5">
            <div className="text-white-500 flex flex-col gap-1">
                <a href="mailto:mobos7wla@gmail.com" className="hover:text-white transition-colors">
                    Get in touch
                </a>
                <span>Burnaby, BC</span>
            </div>

            <div className="flex gap-3">
                <a
                    href="https://github.com/MohamadRef"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                >
                    <img src="/assets/github.svg" alt="GitHub" className="w-1/2 h-1/2" />
                </a>

                <a
                    href="https://www.linkedin.com/in/mohamadrefaai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                >
                    <img src="/assets/linkedin.svg" alt="LinkedIn" className="w-1/2 h-1/2" />
                </a>
            </div>

            <p className="text-white-500">
                © {new Date().getFullYear()} Mohamad Refaai
            </p>
        </footer>
    );
};

export default Footer;
