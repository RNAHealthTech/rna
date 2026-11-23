import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AnimatedLogo from '../components/utility/AnimatedLogo';

interface NavLinkProps {
    to: string;
    children: React.ReactNode;
    onClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => void;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children, onClick }) => {
    const location = useLocation();
    const isActive = location.pathname === to || (location.pathname === '/' && to.startsWith('/#'));

    return (
        <a
            href={to}
            className={`block py-2 text-base lg:text-lg font-semibold whitespace-nowrap text-center transition-all duration-300
            ${isActive 
                ? 'text-purple underline underline-offset-8 decoration-2' 
                : 'hover:text-purple hover:underline hover:underline-offset-8 hover:decoration-2 text-gray-700'}`}
            onClick={onClick}
        >
            {children}
        </a>
    );
};

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const location = useLocation();
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Routes that have a dark purple hero section at the top
    const darkHeroRoutes = ['/', '/services', '/contact', '/about-us', '/projects', '/nmc-guidelines', '/healtech-services', '/healthtech-services-best-healthtech-company-in-delhi-ncr'];
    const hasDarkHero = darkHeroRoutes.includes(location.pathname) || 
        location.pathname.startsWith('/healthtech-services-best-healthtech-company-in-delhi-ncr/') ||
        location.pathname.startsWith('/projects');

    // Light header style when scrolled OR when page does not have a dark purple hero
    const isLightHeader = isScrolled || !hasDarkHero || isMenuOpen;

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
        e.preventDefault();
        const element = document.getElementById(target);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetSection: string) => {
        e.preventDefault();
        if (location.pathname === '/') {
            handleSmoothScroll(e, targetSection);
        } else {
            navigate(`/#${targetSection}`);
        }
        setIsMenuOpen(false);
    };

    const logoColor = isLightHeader ? '#6842c2' : '#FFFFFF';

    return (
        <header
            className={`font-work-sans-slab fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 w-full ${
                isLightHeader
                    ? 'bg-white/95 backdrop-blur-md text-gray-900 shadow-sm border-b border-gray-100'
                    : 'bg-transparent text-white'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <nav className="flex justify-between items-center h-20 w-full">
                    <div className="flex items-center shrink-0">
                        <Link to="/" className="flex items-center" aria-label="RNA HealthTech Home">
                            <AnimatedLogo color={logoColor} className="w-44 sm:w-52 md:w-56 h-auto" />
                        </Link>
                    </div>

                    {/* desktop menu button and appointment button */}
                    <div className="hidden md:flex items-center space-x-4 shrink-0">
                        <Link
                            to="#"
                            onClick={(e) => handleNavigation(e, 'contact')}
                            className={`border-2 font-semibold px-6 py-2 rounded-full transition-all text-sm lg:text-base whitespace-nowrap shrink-0 shadow-sm ${
                                isLightHeader
                                    ? 'bg-purple text-white border-purple hover:bg-lightpurple hover:border-lightpurple hover:text-white'
                                    : 'bg-white text-purple border-white hover:bg-gray-100'
                            }`}
                        >
                            Book Appointment
                        </Link>
                        <button
                            className={`flex items-center justify-center p-2 rounded-xl transition-colors ${
                                isLightHeader
                                    ? 'text-gray-900 hover:bg-purple/10 hover:text-purple'
                                    : 'text-white hover:bg-white/10'
                            }`}
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="w-8 h-8"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 48 48"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                {isMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.5}
                                        d="M10 38L38 10M10 10l28 28"
                                    />
                                ) : (
                                    <g>
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2.5}
                                            d="M6 12h36"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2.5}
                                            d="M10 24h28"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2.5}
                                            d="M14 36h20"
                                        />
                                    </g>
                                )}
                            </svg>
                        </button>
                    </div>

                    {/* mobile menu button */}
                    <button
                        className={`md:hidden p-2 rounded-xl ${
                            isLightHeader ? 'text-gray-900 hover:bg-purple/10 hover:text-purple' : 'text-white'
                        }`}
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                            {isMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 30L30 6M6 6l24 24"
                                />
                            ) : (
                                <g>
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 9h28"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 18h28"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 27h28"
                                    />
                                </g>
                            )}
                        </svg>
                    </button>
                </nav>
            </div>

            {/* Dropdown Menu */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white text-gray-900 shadow-2xl border-t border-gray-100 animate-fadeIn">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-4 lg:gap-8 w-full">
                            <NavLink
                                to="/"
                                onClick={(e) => { e.preventDefault(); navigate('/'); setIsMenuOpen(false); }}
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/about-us"
                                onClick={(e) => { e.preventDefault(); navigate('/about-us'); setIsMenuOpen(false); }}
                            >
                                About Us
                            </NavLink>
                            <NavLink
                                to="/projects"
                                onClick={(e) => { e.preventDefault(); navigate('/projects'); setIsMenuOpen(false); }}
                            >
                                Our Work & Projects
                            </NavLink>
                            <NavLink
                                to="/ai-marketing"
                                onClick={(e) => { e.preventDefault(); navigate('/ai-marketing'); setIsMenuOpen(false); }}
                            >
                                AI Marketing
                            </NavLink>
                            <NavLink
                                to="/healthtech-services-best-healthtech-company-in-delhi-ncr"
                                onClick={(e) => { e.preventDefault(); navigate('/healthtech-services-best-healthtech-company-in-delhi-ncr'); setIsMenuOpen(false); }}
                            >
                                Health Tech Services
                            </NavLink>
                            <NavLink
                                to="/contact"
                                onClick={(e) => { e.preventDefault(); navigate('/contact'); setIsMenuOpen(false); }}
                            >
                                Contact
                            </NavLink>
                        </div>
                        <div className="mt-5 pt-4 border-t border-gray-100 md:hidden">
                            <Link
                                to="#"
                                onClick={(e) => { handleNavigation(e, 'contact'); setIsMenuOpen(false); }}
                                className="block w-full text-white bg-purple hover:bg-lightpurple px-6 py-3 rounded-full text-center font-semibold shadow-md transition-colors"
                            >
                                Book Appointment
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
