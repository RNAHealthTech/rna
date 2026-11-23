import React from 'react';
import { ArrowRight, Search, Palette, Users, MessageSquare, PenTool, MessageCircle, Award, Target, Briefcase, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';
import Helmet from 'react-helmet';

const AboutUs: React.FC = () => {
    const services = [
        { icon: <Search size={24} />, name: "SEO" },
        { icon: <Palette size={24} />, name: "Web Design" },
        { icon: <Users size={24} />, name: "Personal Branding" },
        { icon: <MessageSquare size={24} />, name: "Marketing Strategies" },
        { icon: <MessageCircle size={24} />, name: "Social Media Management" },
        { icon: <PenTool size={24} />, name: "Content Writing" },
        { icon: <Bot size={24} />, name: "AI Marketing" },
    ];

    const values = [
        { icon: <Award size={32} />, title: "Excellence", description: "We strive for excellence in every project we undertake." },
        { icon: <Target size={32} />, title: "Innovation", description: "We constantly innovate to stay ahead in the digital landscape." },
        { icon: <Briefcase size={32} />, title: "Integrity", description: "We maintain the highest standards of integrity in all our dealings." },
    ];

    return (
        <>
         <Helmet>
                <title>Best Health Marketing In India | RNA HealthTech</title>
                <meta name="description" content="RNA HealthTech offers the best health marketing services in India. The company provided end-to-end solutions in health sector with proven growth strategies. Call now 9311666193!" />
                <meta name="keywords" content="ai digital, ai digital marketing, ai digital healthcare, digital marketing for doctors, healthcare seo, hospital digital marketing, rna healthcare, digital agency for healthcare, SEO for doctors, health tech companies" />
                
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
          "Healthcare Content Marketing"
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
        <div className="min-h-screen bg-white text-gray-800 font-work-sans-slab">
            {/* Standard Hero Section */}
            <header className="bg-gradient-to-br from-purple via-purple to-purple-dark text-white pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44 lg:pb-24 relative overflow-hidden text-center">
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <span className="inline-block bg-white/15 text-white text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
                        About Our Mission
                    </span>
                    <h1 className="font-fraunces-slab text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight leading-tight">
                        About RNA HealthTech
                    </h1>
                    <p className="font-work-sans-slab text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                        Revolutionizing Healthcare Marketing
                    </p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <section className="mb-20">
                    <h2 className="font-fraunces-slab text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
                        Our Story
                    </h2>
                    <div className="space-y-4 text-base sm:text-lg text-gray-600 font-work-sans-slab leading-relaxed max-w-4xl">
                        <p>
                            Founded at the intersection of healthcare and technology, RNA HealthTech emerged from a vision to transform how healthcare professionals connect with their patients in the digital age. Our journey began when a group of tech enthusiasts and healthcare veterans recognized a critical gap in the market: the need for specialized digital marketing tailored to the unique challenges of the healthcare industry.
                        </p>
                        <p>
                            Since our inception, we've been on a mission to empower healthcare providers with the digital tools and strategies they need to thrive in an increasingly online world. We understand that in healthcare, trust is paramount, and online reputation can make or break a practice. That's why we've dedicated ourselves to mastering the art and science of digital marketing for healthcare professionals.
                        </p>
                        <p>
                            Today, RNA HealthTech stands as a beacon of innovation in healthcare marketing, continuously evolving to meet the changing needs of our clients and the dynamic digital landscape.
                        </p>
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="font-fraunces-slab text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
                        Our Expertise
                    </h2>
                    <p className="font-work-sans-slab text-base sm:text-lg text-gray-600 mb-8 max-w-3xl leading-relaxed">
                        At RNA HealthTech, we offer a comprehensive suite of digital marketing services tailored specifically for healthcare professionals. Our team of experts specializes in:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => (
                            <div key={index} className="bg-white p-5 sm:p-6 rounded-2xl border border-purple/15 shadow-sm hover:shadow-md transition-all flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-xl bg-purple/10 flex items-center justify-center text-purple shrink-0">
                                    {service.icon}
                                </div>
                                <span className="font-work-sans-slab font-semibold text-gray-900 text-base sm:text-lg">{service.name}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="font-fraunces-slab text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
                        Our Approach
                    </h2>
                    <div className="bg-gradient-to-br from-purple/5 via-white to-lavender/20 p-6 sm:p-10 rounded-3xl border border-purple/15 shadow-sm">
                        <h3 className="font-fraunces-slab text-xl sm:text-2xl font-bold mb-4 text-purple">Innovate. Transform. Elevate.</h3>
                        <div className="space-y-4 text-base sm:text-lg text-gray-600 font-work-sans-slab leading-relaxed">
                            <p>
                                Our approach is rooted in the belief that effective healthcare marketing requires a deep understanding of both the digital landscape and the healthcare industry. We don't just apply generic marketing strategies to healthcare; we develop tailored solutions that respect the unique ethical considerations and regulatory requirements of the medical field.
                            </p>
                            <p>
                                By combining cutting-edge technology with healthcare expertise, we create marketing strategies that not only attract patients but also educate and empower them. Our goal is to elevate your practice's online presence while maintaining the trust and credibility that is crucial in healthcare.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="font-fraunces-slab text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
                        Our Values
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl border border-purple/15 shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center">
                                <div className="w-14 h-14 rounded-2xl bg-purple/10 text-purple mb-5 flex items-center justify-center">
                                    {value.icon}
                                </div>
                                <h3 className="font-fraunces-slab text-xl font-bold mb-2 text-gray-900">{value.title}</h3>
                                <p className="font-work-sans-slab text-sm sm:text-base text-gray-600 leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-lavender/30 rounded-3xl p-8 sm:p-12 border border-purple/15 text-center">
                    <h2 className="font-fraunces-slab text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-gray-900">
                        Join Our Journey
                    </h2>
                    <p className="font-work-sans-slab text-base sm:text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                        At RNA HealthTech, we're always looking for passionate individuals who share our vision of revolutionizing healthcare marketing. Whether you're a digital marketing guru, a healthcare industry expert, or a tech enthusiast, we'd love to hear from you.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link 
                            to="/services" 
                            className="w-full sm:w-auto inline-flex items-center justify-center bg-purple hover:bg-lightpurple text-white font-semibold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
                        >
                            <span>Explore Our Services</span>
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                        <Link 
                            to="/contact" 
                            className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-purple text-purple hover:bg-purple hover:text-white font-semibold py-3 px-8 rounded-full transition-all duration-300"
                        >
                            <span>Contact Us Now</span>
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                </section>
            </main>
        </div>
        </>
    );
};

export default AboutUs;