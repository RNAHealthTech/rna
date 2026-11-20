import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from '@formspree/react'
import { Helmet } from 'react-helmet';

const ContactPage: React.FC = () => {

    const [state, handleSubmit] = useForm('mnnakeoq');
    console.log(state);


    return (
        <>
            <Helmet>
                <title>Book A Call With RNA HealthTech | Customized Health Solutions</title>
                <meta name="description" content="RNA HealthTech combines deep healthcare knowledge with tech expertise. Grow your brand, find effective solutions with ease of a click. Call Now." />
                <meta name="keywords" content="digital marketing for doctors, healthcare seo, hospital digital marketing, rna healthcare, digital agency for healthcare, SEO for doctors, health tech companies" />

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
            <div className="bg-verylight min-h-screen font-work-sans">
                <motion.header
                    className="bg-gradient-to-br from-purple via-purple to-purple-dark text-white pt-32 pb-16 px-4 sm:px-6 lg:px-8 text-center relative shadow-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <motion.h1
                            className="text-4xl sm:text-5xl lg:text-6xl font-fraunces-slab font-bold mb-4 text-white"
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            Get in Touch
                        </motion.h1>
                        <motion.p
                            className="text-lg sm:text-xl font-work-sans text-white/90 max-w-2xl mx-auto"
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            Let's Revolutionize Your Healthcare Marketing Together
                        </motion.p>
                    </div>
                </motion.header>

                <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm border border-purple/10"
                        >
                            <h2 className="text-2xl sm:text-3xl font-fraunces-slab font-bold mb-4 text-purple">Contact Information</h2>
                            <p className="text-base sm:text-lg font-work-sans text-gray-600 mb-8 leading-relaxed">
                                We're here to answer any questions you have about our services. Reach out to us and let's start a conversation about elevating your healthcare practice.
                            </p>
                            <div className="space-y-5">
                                <div className="flex items-start">
                                    <div className="p-2.5 rounded-xl bg-purple/10 text-purple mr-4 shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <span className="font-work-sans text-gray-800 text-base font-medium pt-1">9311666193, 9311666194</span>
                                </div>
                                <div className="flex items-start">
                                    <div className="p-2.5 rounded-xl bg-purple/10 text-purple mr-4 shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <span className="font-work-sans text-gray-800 text-base font-medium pt-1">contact@rnahealthtech.com</span>
                                </div>
                                <div className="flex items-start">
                                    <div className="p-2.5 rounded-xl bg-purple/10 text-purple mr-4 shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <span className="font-work-sans text-gray-800 text-base font-medium pt-1">Place L29 L34, First Floor, Connaught Place, New Delhi, India - 110001</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm border border-purple/10"
                        >
                            {state.succeeded ? (
                                <div className="py-12 text-center">
                                    <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                                        ✓
                                    </div>
                                    <h3 className="text-2xl font-fraunces-slab font-bold text-purple mb-2">
                                        Your Form has been sent successfully!
                                    </h3>
                                    <p className="text-gray-600 font-work-sans text-sm">
                                        Thank you for reaching out. Our team will get back to you shortly.
                                    </p>
                                </div>
                            ) : (
                                <motion.div>
                                    <h2 className="text-2xl sm:text-3xl font-fraunces-slab font-bold mb-6 text-purple">Send Us a Message</h2>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label htmlFor="name" className="block text-gray-700 text-sm font-semibold mb-1.5">Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                id="name"
                                                required
                                                placeholder="Enter full name"
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="phone" className="block text-gray-700 text-sm font-semibold mb-1.5">Phone</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                id="phone"
                                                placeholder="Enter phone number"
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-1.5">Email (optional)</label>
                                            <input
                                                type="email"
                                                name="email"
                                                id="email"
                                                placeholder="Enter email address"
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="block text-gray-700 text-sm font-semibold mb-1.5">How can I help?</label>
                                            <textarea
                                                name="message"
                                                id="message"
                                                placeholder="Tell us about your requirements..."
                                                required
                                                rows={4}
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm resize-none"
                                            ></textarea>
                                        </div>

                                        <motion.button
                                            type="submit"
                                            className="w-full bg-purple text-white py-3.5 px-6 rounded-full font-semibold hover:bg-lightpurple shadow-md transition-all duration-300"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}>
                                            Schedule Appointment
                                        </motion.button>
                                    </form>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                </main>

                <motion.section
                    className="bg-lavender/40 py-16 px-4 sm:px-6 lg:px-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <div className="max-w-7xl mx-auto text-center">
                        <h2 className="text-3xl sm:text-4xl font-fraunces-slab font-bold mb-4 text-purple">Visit Our Office</h2>
                        <p className="text-base sm:text-lg font-work-sans text-gray-700 max-w-3xl mx-auto mb-8">
                            We're conveniently located in the heart of the Central Park Area. Stop by for a coffee and let's discuss how we can help your practice thrive in the digital world.
                        </p>
                        <div className="flex justify-center mb-4">
                            <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-sm border border-purple/15 bg-white p-2">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28021.314610183075!2d77.19809103376329!3d28.60984529331111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd374152412b%3A0x698d3a6416e511aa!2sAwfis%20Connaught%20Place!5e0!3m2!1sen!2sin!4v1726033078579!5m2!1sen!2sin"
                                    width="100%"
                                    height="420"
                                    style={{ border: 0, borderRadius: '12px' }}
                                    allowFullScreen
                                    loading="lazy"
                                    title="Our Office"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>
                    </div>
                </motion.section>
            </div>
        </>
    );
};

export default ContactPage;