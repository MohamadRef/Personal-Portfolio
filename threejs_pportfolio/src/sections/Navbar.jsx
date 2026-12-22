import { useState } from 'react';
import { navLinks } from "../constants/index.js";

const NavItems = ({ onNavigate }) => {
    const handleScroll = (href) => {
        const sectionId = href.replace('#', '');
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <ul className="nav-ul">
            {navLinks.map(({ id, href, name }) => (
                <li key={id} className="nav-li">
                    <a
                        href={href}
                        className="nav-li_a"
                        onClick={(e) => {
                            e.preventDefault();
                            handleScroll(href);
                            onNavigate?.();
                        }}
                    >
                        {name}
                    </a>
                </li>
            ))}
        </ul>
    );
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen((prevIsOpen) => !prevIsOpen);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/90">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center py-5 mx-auto c-space">
                    {/* Logo */}
                    <a href="#home" className="text-neutral-400 font-bold text-xl hover:text-white transition-colors">
                        Mohamad
                    </a>

                    {/* Mobile Menu Button */}
                    <button onClick={toggleMenu} className="text-neutral-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:hidden flex" aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} aria-controls={isOpen ? 'mobile-navigation' : undefined}>
                        <img src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"} alt={isOpen ? "Close menu" : "Open menu"} className="w-6 h-6" />
                    </button>

                    {/* Desktop Navigation */}
                    <nav aria-label="Main navigation" className="sm:flex hidden">
                        <NavItems />
                    </nav>
                </div>
            </div>

            {/* Mobile Navigation Sidebar */}
            {isOpen && (
                <div id="mobile-navigation" className="nav-sidebar max-h-screen sm:hidden">
                    <nav aria-label="Mobile navigation" className="p-5">
                        <NavItems onNavigate={() => setIsOpen(false)} />
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
