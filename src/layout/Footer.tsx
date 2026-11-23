import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { motion } from 'framer-motion';
import { XIcon, LinkedinIcon, FacebookIcon } from "../components/icons";
import { FaLocationArrow } from 'react-icons/fa6';
import AnimatedLogo from '../components/utility/AnimatedLogo';

const FooterLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <Link 
    to={href} 
    className="inline-block text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 text-sm sm:text-base font-work-sans-slab"
  >
    {children}
  </Link>
);

const SocialLink = ({ href, icon: Icon, label }: { href: string, icon: React.ElementType, label: string }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    aria-label={label}
    className="w-10 h-10 rounded-full bg-white/10 hover:bg-purple text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-sm"
  >
    <Icon className="h-4 w-4" />
  </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gradient-to-b from-gray-950 via-black to-black text-white rounded-t-[2.5rem] shadow-2xl relative overflow-hidden font-work-sans-slab">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Column 1: Brand & About */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link to="/" className="inline-block mb-5">
              <AnimatedLogo color="#FFFFFF" className="w-48 sm:w-56 h-auto" />
            </Link>
            <p className="text-sm sm:text-base text-gray-300 font-work-sans-slab leading-relaxed max-w-sm mb-6">
              We tailor strategies to manage your online reputation with the nuance and understanding it deserves.
            </p>
            <div className="flex space-x-3">
              <SocialLink href="https://linkedin.com" icon={LinkedinIcon} label="LinkedIn" />
              <SocialLink href="https://facebook.com" icon={FacebookIcon} label="Facebook" />
              <SocialLink href="https://twitter.com" icon={XIcon} label="X (Twitter)" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-base sm:text-lg font-bold font-fraunces-slab text-white mb-4 tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              <li><FooterLink href="/">Home</FooterLink></li>
              <li><FooterLink href="/about-us">About Us</FooterLink></li>
              <li><FooterLink href="/projects">Our Work & Projects</FooterLink></li>
              <li><FooterLink href="/ai-marketing">AI Marketing</FooterLink></li>
              <li><FooterLink href="/services">Services</FooterLink></li>
              <li><FooterLink href="/nmc-guidelines">NMC Guidelines</FooterLink></li>
              <li><FooterLink href="/contact">Contact</FooterLink></li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="lg:col-span-4">
            <h3 className="text-base sm:text-lg font-bold font-fraunces-slab text-white mb-4 tracking-wide">
              Contact Us
            </h3>
            <div className="space-y-3.5 text-sm sm:text-base text-gray-300 font-work-sans-slab">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-purple">
                  <FaPhoneAlt className="h-3.5 w-3.5 text-white" />
                </div>
                <a href="tel:9311666193" className="hover:text-white transition-colors">
                  +91 9311666193
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-purple">
                  <FaPhoneAlt className="h-3.5 w-3.5 text-white" />
                </div>
                <a href="tel:9311666194" className="hover:text-white transition-colors">
                  +91 9311666194
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-purple">
                  <FaEnvelope className="h-3.5 w-3.5 text-white" />
                </div>
                <a href="mailto:contact@rnahealthtech.com" className="hover:text-white transition-colors">
                  contact@rnahealthtech.com
                </a>
              </div>

              <div className="flex items-start space-x-3 pt-1">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-purple mt-0.5">
                  <FaLocationArrow className="h-3.5 w-3.5 text-white" />
                </div>
                <p className="text-gray-300 leading-snug">
                  Place L29 L34, First Floor, Connaught Place, New Delhi, India - 110001
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/10 text-center text-xs sm:text-sm text-gray-400 font-work-sans-slab">
          <p>&copy; {new Date().getFullYear()} RNA HealthTech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
