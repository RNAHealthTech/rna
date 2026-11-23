import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AnimatedLogo from '../components/utility/AnimatedLogo';

interface NavItem {
    label: string;
    to: string;
}

const NAV_ITEMS: NavItem[] = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about-us' },
    { label: 'Our Work & Projects', to: '/projects' },
    { label: 'AI Marketing', to: '/ai-marketing' },
    { label: 'Health Tech Services', to: '/healthtech-services-best-healthtech-company-in-delhi-ncr' },
    { label: 'Contact', to: '/contact' },
];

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
            setIsScrolled(window.scrollY > 15);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Close menu on route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    // Routes that have a dark purple hero section at the top
    const darkHeroRoutes = [
        '/',
        '/services',
        '/contact',
        '/about-us',
        '/projects',
        '/nmc-guidelines',
        '/healtech-services',
        '/healthtech-services-best-healthtech-company-in-delhi-ncr',
    ];
    const hasDarkHero =
        darkHeroRoutes.includes(location.pathname) ||
        location.pathname.startsWith('/healthtech-services-best-healthtech-company-in-delhi-ncr/') ||
        location.pathname.startsWith('/projects');

    // Light header style when scrolled OR when page does not have a dark purple hero OR when mobile menu is open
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

    const isLinkActive = (to: string) => {
        if (to === '/') {
            return location.pathname === '/';
        }
        return location.pathname === to || location.pathname.startsWith(to + '/');
    };

    const logoColor = isLightHeader ? '#6842c2' : '#FFFFFF';

    return (
        <header
            className={`font-work-sans fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 w-full ${
                isLightHeader
                    ? 'bg-white/95 backdrop-blur-md text-gray-900 shadow-sm border-b border-gray-100'
                    : 'bg-transparent text-white'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <nav className="flex justify-between items-center h-20 w-full gap-2 sm:gap-4">
                    {/* Logo */}
                    <div className="flex items-center shrink-0">
                        <Link to="/" className="flex items-center" aria-label="RNA HealthTech Home">
                            <AnimatedLogo color={logoColor} className="w-40 sm:w-48 lg:w-52 h-auto transition-all duration-300" />
                        </Link>
                    </div>

                    {/* Desktop Navigation Links (1024px and above) */}
                    <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
                        {NAV_ITEMS.map((item) => {
                            const active = isLinkActive(item.to);
                            return (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className={`px-3 py-2 text-sm xl:text-[15px] font-semibold rounded-lg transition-all duration-200 whitespace-nowrap ${
                                        active
                                            ? isLightHeader
                                                ? 'text-purple bg-purple/10 font-bold shadow-xs'
                                                : 'text-white bg-white/20 font-bold backdrop-blur-sm'
                                            : isLightHeader
                                                ? 'text-gray-700 hover:text-purple hover:bg-purple/5'
                                                : 'text-white/85 hover:text-white hover:bg-white/10'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Desktop CTA Button */}
                    <div className="hidden lg:flex items-center shrink-0">
                        <Link
                            to="#"
                            onClick={(e) => handleNavigation(e, 'contact')}
                            className={`font-semibold px-6 py-2.5 rounded-full transition-all duration-300 text-sm xl:text-[15px] whitespace-nowrap shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] ${
                                isLightHeader
                                    ? 'bg-purple text-white hover:bg-lightpurple'
                                    : 'bg-white text-purple hover:bg-gray-100'
                            }`}
                        >
                            Book Appointment
                        </Link>
                    </div>

                    {/* Tablet & Mobile Right Area (below 1024px) */}
                    <div className="flex lg:hidden items-center space-x-2 sm:space-x-3 shrink-0">
                        {/* Compact Book Appointment button for tablets / larger mobiles */}
                        <Link
                            to="#"
                            onClick={(e) => handleNavigation(e, 'contact')}
                            className={`hidden sm:inline-flex items-center font-semibold px-4 py-2 rounded-full transition-all duration-200 text-xs sm:text-sm whitespace-nowrap shadow-xs ${
                                isLightHeader
                                    ? 'bg-purple text-white hover:bg-lightpurple'
                                    : 'bg-white text-purple hover:bg-gray-100'
                            }`}
                        >
                            Book Appointment
                        </Link>

                        {/* Hamburger button (visible ONLY below 1024px) */}
                        <button
                            className={`p-2 rounded-xl transition-colors focus:outline-none ${
                                isLightHeader
                                    ? 'text-gray-900 hover:bg-purple/10 hover:text-purple'
                                    : 'text-white hover:bg-white/10'
                            }`}
                            onClick={toggleMenu}
                            aria-label="Toggle navigation menu"
                            aria-expanded={isMenuOpen}
                        >
                            <svg
                                className="w-7 h-7"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                {isMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile & Tablet Dropdown Menu Drawer (below 1024px) */}
            {isMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-white text-gray-900 shadow-2xl border-t border-gray-100 animate-fadeIn overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-2">
                        {NAV_ITEMS.map((item) => {
                            const active = isLinkActive(item.to);
                            return (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`flex items-center justify-between py-3 px-4 rounded-xl text-base font-semibold transition-all duration-200 ${
                                        active
                                            ? 'text-purple bg-purple/10 font-bold'
                                            : 'text-gray-700 hover:text-purple hover:bg-gray-50'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    {active && (
                                        <span className="w-2 h-2 rounded-full bg-purple"></span>
                                    )}
                                </Link>
                            );
                        })}

                        <div className="pt-4 mt-2 border-t border-gray-100">
                            <Link
                                to="#"
                                onClick={(e) => handleNavigation(e, 'contact')}
                                className="block w-full text-white bg-purple hover:bg-lightpurple px-6 py-3.5 rounded-full text-center font-semibold shadow-md transition-all duration-200 text-sm sm:text-base"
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
