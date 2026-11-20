import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Bot, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';


interface Service {
    name: string;
    description: string;
    icon: React.ReactNode;
}

const services: Service[] = [
    {
        name: 'SEO for Healthcare',
        description: 'Dominate search results and attract more patients with our healthcare-specific SEO strategies.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
    },
    {
        name: 'Medical Web Design',
        description: 'Create stunning, user-friendly websites that inspire trust and convert visitors into patients.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        name: 'Doctor Branding',
        description: 'Build a powerful personal brand that sets you apart in the competitive healthcare landscape.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
    {
        name: 'Healthcare Marketing Strategies',
        description: 'Develop data-driven marketing plans tailored to your specific medical practice or healthcare business.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
    },
    {
        name: 'Medical Social Media Management',
        description: 'Engage with patients, build trust, and grow your practice through expert social media management.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
        ),
    },
    {
        name: 'Medical Content Writing',
        description: 'Educate and attract patients with compelling, accurate, and SEO-optimized healthcare content.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
        ),
    },
    {
        name: 'Digital AI',
        description: 'Empower your healthcare practice with smart AI automation, intelligent patient engagement, virtual assistants, and next-generation digital healthcare solutions.',
        icon: (
            <Bot className="h-8 w-8" />
        ),
    },
];

const Services: React.FC = () => {

    return (
        <>
            <Helmet>
                <title>Health Sector Website Development, SEO, Social Media Management</title>
                <meta name="description" content="Seeking a trusted partner for digital growth? RNA HealthTech provides deep healthcare insight with tech expertise. Call Now 9311666193." />
                <meta name="keywords" content="ai digital, ai digital marketing, ai digital healthcare, ai healthcare solutions, digital marketing for doctors, healthcare seo, hospital digital marketing, rna healthcare, digital agency for healthcare, SEO for doctors, health tech companies" />

                <link rel="canonical" href="https://rnahealthtech.com" />

                {/* Open Graph Tags */}
                <meta property="og:title" content="RNA HealthTech | Digital Marketing for Doctors & Hospitals" />
                <meta property="og:description" content="Transform your healthcare practice with expert digital marketing. SEO for doctors, hospital marketing & health tech services." />
                <meta property="og:url" content="https://rnahealthtech.com" />
                <meta property="og:type" content="website" />
                <meta property="og:image" content="https://rnahealthtech.com/og-home.jpg" />

                {/* Organization Schema */}
                <script type="application/ld+json">{`
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "RNA HealthTech",
                "url": "https://rnahealthtech.com",
                "logo": "https://rnahealthtech.com/logo.png",
                "description": "",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Place L29 L34, First Floor, Connaught Place",
                  "addressLocality": "New Delhi",
                  "addressRegion": "New Delhi",
                  "postalCode": "110001",
                  "addressCountry": "India"
                },
                "contactPoint": [
                  {
                    "@type": "ContactPoint",
                    "telephone": "+91-9311666193",
                    "contactType": "customer service",
                    "availableLanguage": ["English", "Hindi"]
                  },
                  {
                    "@type": "ContactPoint",
                    "telephone": "+91-9311666194",
                    "contactType": "sales",
                    "availableLanguage": ["English", "Hindi"]
                  }
                ],
                "email": "contact@rnahealthtech.com",
                "founder": {
                  "@type": "Person",
                  "name": "RNA HealthTech Team"
                },
                "foundingDate": "2020",
                "areaServed": [
                  {
                    "@type": "Country",
                    "name": "India"
                  },
                  {
                    "@type": "Country",
                    "name": "United States"
                  },
                  {
                    "@type": "Country",
                    "name": "Canada"
                  }
                ],
                "serviceArea": [
                  "Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune", "Kolkata", "Ahmedabad", "Surat", "Jaipur",
                  "New York", "Los Angeles", "Chicago", "Houston", "Toronto", "Vancouver", "Montreal"
                ],
                "knowsAbout": [
                  "Digital Marketing for Doctors",
                  "Healthcare SEO",
                  "Hospital Digital Marketing",
                  "Health Tech Marketing",
                  "Medical Practice Marketing",
                  "Healthcare Content Marketing",
                  "AI Digital Healthcare Solutions"
                ]
              }
            `}</script>

                {/* Website Schema */}
                <script type="application/ld+json">{`
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": "RNA HealthTech",
                "alternateName": "RNA Healthcare",
                "url": "https://rnahealthtech.com",
                "description": "Premier healthcare digital marketing agency providing SEO services for doctors, hospitals and health tech companies",
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": "https://rnahealthtech.com/search?q={search_term_string}",
                  "query-input": "required name=search_term_string"
                },
                "about": {
                  "@type": "Thing",
                  "name": "Healthcare Digital Marketing"
                }
              }
            `}</script>

                {/* Local Business Schema */}
                <script type="application/ld+json">{`
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "name": "RNA HealthTech",
                "image": "https://rnahealthtech.com/office.jpg",
                "telephone": "+91-9311666193",
                "email": "contact@rnahealthtech.com",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Place L29 L34, First Floor, Connaught Place",
                  "addressLocality": "New Delhi",
                  "addressRegion": "New Delhi",
                  "postalCode": "110001",
                  "addressCountry": "India"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": "28.6328",
                  "longitude": "77.2197"
                },
                "openingHoursSpecification": [
                  {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    "opens": "09:00",
                    "closes": "18:00"
                  }
                ],
                "priceRange": "$$"
              }
            `}</script>
            </Helmet>

            <div className="bg-verylight min-h-screen">
                <div className="absolute h-48 inset-0 bg-purple z-0 bg-opacity-0" />

                <motion.header
                    className="bg-gradient-to-r from-purple to-lightpurple text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    <motion.div
                        className="absolute inset-0 z-0"
                        style={{
                            backgroundImage: "url('/api/placeholder/1200/800')",
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                    />
                    <div className="max-w-7xl mx-auto text-center relative z-10">
                        <motion.h1
                            className="text-4xl sm:text-5xl lg:text-6xl font-fraunces-slab font-bold mb-4 shadow-text"
                            initial={{ y: -50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            Revolutionize Your Healthcare Services
                        </motion.h1>
                        <motion.p
                            className="text-xl sm:text-2xl font-work-sans-slab max-w-3xl mx-auto"
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            Innovate. Transform. Elevate Your Practice with RNA HealthTech
                        </motion.p>
                    </div>
                </motion.header>

                <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                    <motion.h2
                        className="text-3xl sm:text-4xl font-fraunces-slab font-bold mb-12 text-center text-purple"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        Why Choose RNA HealthTech?
                    </motion.h2>
                    <motion.p
                        className="text-xl font-work-sans-slab mb-12 text-center max-w-4xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        In the complex world of healthcare, your online presence is your first impression. At RNA HealthTech, we combine deep healthcare industry knowledge with cutting-edge digital marketing expertise to elevate your practice above the competition.
                    </motion.p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.name}
                                className="bg-white rounded-lg shadow-lg overflow-hidden"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-center w-16 h-16 bg-purple rounded-full mb-4 text-white">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-2xl font-fraunces-slab font-bold mb-2">{service.name}</h3>
                                    <p className="text-gray-600 font-work-sans-slab">{service.description}</p>
                                    {service.name === 'Digital AI' && (
                                        <div className="mt-4 pt-3 border-t border-gray-100">
                                            <Link
                                                to="/digital-ai"
                                                className="inline-flex items-center space-x-1.5 text-purple font-semibold text-sm hover:underline"
                                            >
                                                <span>Explore Digital AI Services</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Digital AI Spotlight Banner */}
                    <div className="mt-16 bg-gradient-to-r from-purple/15 via-lavender/40 to-purple/15 border border-purple/30 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md relative overflow-hidden">
                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 rounded-2xl bg-purple text-white flex items-center justify-center shrink-0 mt-1">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <span className="inline-block bg-purple/15 text-purple text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                                    Latest Offering • Digital AI Frontier
                                </span>
                                <h3 className="text-2xl font-bold font-fraunces-slab text-gray-900 mb-1">
                                    ChatGPT Business Presence & Digital AI Services
                                </h3>
                                <p className="text-gray-600 font-work-sans-slab text-sm max-w-2xl">
                                    Google search was the beginning. Digital AI is the next frontier. Establish official ChatGPT business claiming, entity schema, and healthcare AI discovery with RNA HealthTech.
                                </p>
                            </div>
                        </div>
                        <Link
                            to="/digital-ai"
                            className="shrink-0 bg-purple hover:bg-lightpurple text-white font-semibold px-6 py-3 rounded-[40px] text-sm shadow-md transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                        >
                            <span>Explore Digital AI</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* NMC Compliance Callout Banner */}
                    <div className="mt-16 bg-gradient-to-r from-purple/10 via-lavender/40 to-purple/10 border border-purple/20 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 rounded-2xl bg-purple text-white flex items-center justify-center shrink-0 mt-1">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <span className="inline-block bg-purple/15 text-purple text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                                    NMC Regulatory Standards
                                </span>
                                <h3 className="text-2xl font-bold font-fraunces-slab text-gray-900 mb-1">
                                    100% NMC-Compliant Healthcare Marketing
                                </h3>
                                <p className="text-gray-600 font-work-sans-slab text-sm max-w-2xl">
                                    Protect your medical license with ethical healthcare branding. Zero misleading claims, strictly vetted clinical content, and no prohibited patient testimonials.
                                </p>
                            </div>
                        </div>
                        <a
                            href="/nmc-guidelines"
                            className="shrink-0 bg-purple hover:bg-lightpurple text-white font-semibold px-6 py-3 rounded-[40px] text-sm shadow-md transition-all duration-300 hover:scale-105"
                        >
                            Explore NMC Guidelines
                        </a>
                    </div>
                </main>

                <section className="bg-lavender py-16 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto text-center">
                        <motion.h2
                            className="text-3xl sm:text-4xl font-fraunces-slab font-bold mb-8 text-purple"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            The RNA HealthTech Advantage
                        </motion.h2>
                        <motion.p
                            className="text-xl font-work-sans-slab mb-12 max-w-3xl mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            We don't just offer services; we deliver results. Our team of healthcare marketing experts understands the unique challenges and opportunities in your field. Here's why leading healthcare providers choose us:
                        </motion.p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { value: '1+ week', label: 'Rapid Strategy Implementation' },
                                { value: '20+', label: 'Cutting-Edge Technologies' },
                                { value: '99%', label: 'Patient Targeting Accuracy' },
                                { value: '100+', label: 'Satisfied Healthcare Clients' },
                            ].map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    className="bg-white rounded-lg shadow-lg p-6"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="text-3xl font-fraunces-slab font-bold text-purple mb-2">{stat.value}</div>
                                    <div className="text-gray-600 font-work-sans-slab">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <motion.h2
                            className="text-3xl sm:text-4xl font-fraunces-slab font-bold mb-8 text-center text-purple"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            Your Success Is Our Mission
                        </motion.h2>
                        <motion.div
                            className="flex flex-col md:flex-row items-center justify-between"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <div className="md:w-1/2 mb-8 md:mb-0">
                                <img src="/images/doctor-services.jpg" alt="Healthcare professionals" className="h-[90%] rounded-[30px] shadow-lg" loading='lazy' />
                            </div>
                            <div className="md:w-1/2 md:pl-8">
                                <p className="text-lg font-work-sans-slab mb-6">
                                    At RNA HealthTech, we understand that your success is measured in lives improved and patients helped. Our tailored digital marketing strategies are designed to:
                                </p>
                                <ul className="list-disc pl-6 text-lg font-work-sans-slab mb-6">
                                    <li>Increase your online visibility to potential patients</li>
                                    <li>Build trust and credibility in your medical expertise</li>
                                    <li>Streamline patient acquisition and retention</li>
                                    <li>Optimize your practice's operational efficiency</li>
                                    <li>Stay ahead of healthcare marketing trends and regulations</li>
                                </ul>
                                <p className="text-lg font-work-sans-slab">
                                    Choose RNA HealthTech and let us handle your digital presence while you focus on what matters most – providing exceptional care to your patients.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <motion.section
                    className="bg-purple text-white py-16 px-4 sm:px-6 lg:px-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="max-w-7xl mx-auto text-center">
                        <h2 className="text-3xl sm:text-4xl font-fraunces-slab font-bold mb-8">Ready to Transform Your Healthcare Marketing?</h2>
                        <p className="text-xl font-work-sans-slab mb-12 max-w-3xl mx-auto">
                            Let's collaborate to create a digital strategy that sets your practice apart. Contact us today for a free consultation and take the first step towards revolutionizing your healthcare marketing.
                        </p>
                        <motion.a
                            href="/contact"
                            className="inline-block bg-white text-purple px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get Started Now
                        </motion.a>
                    </div>
                </motion.section>
            </div>
        </>
    );
};

export default Services;