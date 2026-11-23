import React, { useState, useEffect, useRef } from "react";
import { motion } from 'framer-motion';
import TextCarousel from "../components/utility/TextCarousel";
import DropdownItem from "../components/utility/DropdownItem";
import TinderCard from "react-tinder-card";
import { ValidationError, useForm } from "@formspree/react";
import { Link, useNavigate } from "react-router-dom";
import LandingCarousel from "../components/utility/LandingCarousel";
import AnimatedText from "../components/utility/AnimatedText";
import { DesktopImageCarousel, ResponsiveImageCarousel } from "../components/utility/ImageCarousel";
import TestimonialsSection from "../components/utility/TestimonialsSection";
import { Helmet } from "react-helmet";
import { ShieldCheck, CheckCircle2, XCircle, FileText, ArrowRight, Bot, Sparkles, Cpu, TrendingUp } from "lucide-react";
import AppointmentModal from "../components/utility/AppointmentModal";
// import TypeformFlow from "../components/utility/PackageBuilder";

interface Gif {
    image: string,
    title: string,
}

interface ServiceCardProps {
    image: string,
    title: string,
}


const gifs = [
    {
        image: '/images/seo.gif',
        title: 'SEO'
    },
    {
        image: '/images/content-writing.gif',
        title: 'Content Writing'
    },
    {
        image: '/images/website-development.gif',
        title: 'Website Desiging'
    },
    {
        image: '/images/marketing.gif',
        title: 'Marketing Strategies'
    }
]

const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return isMobile;
}


const ServiceCard: React.FC<ServiceCardProps> = ({ title, image }) => {
    const navigate = useNavigate();

    return (<div className="bg-gray-200 ring-1 ring-gray-200 rounded-lg lg:rounded-[40px] shadow-lg p-6 lg:p-4 w-full h-full flex flex-col">
        <img src={image} alt={title} className="w-full h-4/6 lg:h-5/6 object-cover rounded-[30px] mb-4" />
        <div className="flex flex-row justify-between items-center mt-12 lg:mt-4">
            <h3 className="text-lg lg:text-2xl font-semibold text-center">{title}</h3>
            <button onClick={() => navigate('/services')} className="text-black text-sm lg:text-xl font-semibold border-2 px-4 py-2 border-solid border-black/80 rounded-[40px]">Services</button>
        </div>
    </div>
    )
};
// Add a slight tilt effect to the ServiceCard component by applying a rotation transform based on the index of the card


const Home: React.FC = () => {

    const navigate = useNavigate();
    const [state, handleSubmit] = useForm('mnnakeoq');
    console.log(state);

    const isMobile = useIsMobile();


    const [currentGifIndex, setCurrentGifIndex] = useState<number>(0);

    const handleGifNavigation = (index: number) => {
        setCurrentGifIndex(index);
    };

    useEffect(() => {
        let intervalId: NodeJS.Timeout;

        if (isMobile) {
            intervalId = setInterval(() => {
                setCurrentGifIndex((prevIndex) => (prevIndex + 1) % gifs.length);
            }, 3000);
        }

        return () => {
            if (intervalId) {
                clearInterval(intervalId);
            }
        };
    }, [isMobile]);


    const texts: string[] = [
        "Web Design ",
        "SEO",
        "Social Media Management",
        "Content Writing",
        "AI Marketing",
        "RNA Health Tech"
    ]

    const items = [
        {
            title: 'Tailored Digital Solutions',
            content: 'RNA HealthTech provides customized digital strategies that resonate with your target audience, ensuring your brand stands out in the competitive health tech space.'
        },
        {
            title: 'Expanding Your Reach',
            content: "Our expertise in digital marketing extends your brand's reach, connecting you with healthcare professionals and patients worldwide."
        },
        {
            title: 'Innovative Health Solutions',
            content: 'At RNA HealthTech, we combine cutting-edge technology with deep industry knowledge to deliver health solutions that transform patient care and improve outcomes.'
        }
    ];


    const renderCard = (gif: Gif, index: number) => (
        <motion.div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden w-full max-w-sm mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="relative aspect-square w-full ring-1 ring-zinc-100/50 backdrop-blur-md">
                <img
                    src={gif?.image}
                    alt={gif?.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
            </div>
            <div className="p-4 text-center">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{gif?.title}</h3>
            </div>
        </motion.div>
    );

    const [texts2, setTexts2] = useState<ServiceCardProps[]>([



        {
            title: "Social Media",
            image: "/images/social.jpg"
        },
        {
            title: "Content Writing",
            image: "/images/results.jpg",
        },

        {
            title: "Marketing",
            image: "/images/marketing.jpg",
        },
        {
            title: "SEO",
            image: "/images/seo.jpg",
        },
        {
            title: "Web Design",
            image: "/images/website.jpg",
        },
        {
            title: "AI Marketing",
            image: "/images/marketing.jpg",
        },

    ]);



    const imageCarousel = [
        { src: "/content/headache-desktop.png", alt: "Dr. Debashish Chowdhury", title: "Dr. Debashish Chowdhury" },
        { src: "/content/ajay-homepage.png", alt: "Dr. Ajay Aggarwal", title: "Dr. Ajay Aggarwal" },
        { src: "/content/setu-home.png", alt: "Dr. Setu Gupta", title: "Dr. Setu Gupta" },
        { src: "/content/karuna-home.png", alt: "Kaurna Hospital", title: "Karuna Hospital" },
        { src: "/content/kanika-home.png", alt: "Dr. Kainka Jain", title: "Dr. Kanika Jain" },
        { src: "/content/bushra-homepage.png", alt: "Dr. Bushra Zahoor", title: "Dr. Bushra Zahoor" },
        { src: "/content/gunjan-home.png", alt: "Dr. Gangesh Gunjan", title: "Dr. Gangesh Gunjan" },
        { src: "/content/neuropoint-desktop.png", alt: "Neuropoint Medical Centre", title: "Neuropoint Medical Centre" },
        { src: "/content/randeep-desktop.png", alt: "Dr. Randeep Rana", title: "Dr. Randeep Rana" },
        { src: "/content/humali-desktop.png", alt: "Dr. Huma Ali", title: "Dr. Huma Ali" },
        { src: "/content/gourav-desktop.png", alt: "Dr. Gourav Siwas", title: "Dr. Gourav Siwas" },
        { src: "/content/aditi-desktop.png", alt: "Dr. Aditi Garg", title: "Dr. Aditi Garg" }
    ]


    const initialCards = useRef(texts2);
    const [lastInteraction, setLastInteraction] = useState(Date.now());
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);
    console.log(lastInteraction);
    const cardRefs = useRef<any[]>([]);

    const onSwipe = (direction: string, title: string) => {
        console.log('You swiped: ' + direction + ' on ' + title);
        setLastInteraction(Date.now());
    }

    const onCardLeftScreen = (title: string) => {
        console.log(title + ' left the screen');
        setTexts2(prev => prev.filter(card => card.title !== title));
    }

    useEffect(() => {
        if (texts2.length === 0) {
            setTimeout(() => {
                setTexts2(initialCards.current);

            }, 1000);
        }
    }, [texts2]);

    return (
        <>
            <Helmet>
                <title>RNA HealthTech | Digital Marketing for Doctors & Hospitals | Healthcare SEO | Medical SEO | SEO for Doctors Services India</title>
                <meta name="description" content="Best health marketing & seo for hospitals, doctors, and clinics in India, US, UK, UAE, Australia. Call now 9311666193" />
                <meta name="keywords" content="ai digital, ai digital marketing, ai digital healthcare, ai healthtech, digital marketing for doctors, healthcare seo, hospital digital marketing, rna healthcare, digital agency for healthcare, SEO for doctors, health tech companies" />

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
        "priceRange": "$500"
      }
    `}</script>
            </Helmet>
            <main className="flex-grow px-4 py-8 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
                <motion.div className="absolute top-0 left-0 w-full h-[850px] bg-gradient-to-br from-purple via-purple to-purple/85 rounded-br-[40%] z-0 pointer-events-none"></motion.div>
                <motion.section id="landing" className="mb-12 max-w-screen-xl mx-auto overflow-x-hidden relative z-10">
                    <LandingCarousel />
                </motion.section>

                <motion.div
                    className="w-full max-w-7xl mx-auto bg-white/95 backdrop-blur-md border border-purple/15 rounded-3xl p-6 sm:p-10 lg:p-14 shadow-xl z-10 mt-16 sm:mt-24 mb-16 relative"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            className="flex flex-col lg:flex-row lg:items-center lg:space-x-12"
                        >
                            <motion.div className="w-full lg:w-1/3 mb-8 lg:mb-0 space-y-4 text-center flex items-center justify-center bg-purple/5 border border-purple/10 rounded-2xl p-6 sm:p-8">
                                <AnimatedText />
                            </motion.div>
                            <motion.div
                                className="w-full lg:w-2/3 text-center lg:text-left"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                            >
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-fraunces-slab font-bold text-purple mb-6">About RNA HealthTech</h2>
                                <div className="text-gray-700 max-w-3xl text-sm sm:text-base lg:text-lg space-y-5 font-work-sans leading-relaxed">
                                    <p className="leading-relaxed">
                                        RNA HealthTech combines the skills of tech wizards with the experience of seasoned healthcare professionals. We tailor strategies to manage your online reputation with the nuance and understanding it deserves.
                                    </p>
                                    <p className="leading-relaxed">
                                        In the world of online directories, consulting platforms, and healthcare portals, your online reputation is often mismanaged by others. RNA HealthTech steps in to change that narrative.
                                    </p>
                                    <p className="leading-relaxed">
                                        We give you back control and help you outshine the competition with the perfect blend of digital and traditional marketing. Our approach is simple yet effective: we identify the right audience, analyze their online behavior, and tailor strategies to connect with them, ultimately converting them into your patients.
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>

                <motion.section
                    id="portfolio"
                    className="flex flex-col items-center mt-16 sm:mt-24 mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center font-fraunces-slab text-purple mb-8 sm:mb-12">Portfolio</h2>
                    <motion.div className="flex justify-center w-full px-4 md:px-6 lg:px-8">
                        <motion.div className="w-full max-w-4xl bg-white border border-purple/15 rounded-3xl shadow-xl relative overflow-hidden p-8 sm:p-12 lg:p-16 text-center">
                            <motion.div className="space-y-6 text-center">
                                <h3 className="text-3xl lg:text-4xl font-bold font-fraunces-slab text-gray-900">Design. Dazzle. Deliver</h3>
                                <p className="text-lg lg:text-xl text-purple font-semibold font-work-sans">
                                    We think different.
                                </p>
                                <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-work-sans leading-relaxed">
                                    At RNA HealthTech, dedicated medical marketing professionals work with a three-dimensional approach so that you rise above the crowd.
                                </p>
                                <p className="text-base sm:text-lg lg:text-xl text-gray-700 font-work-sans leading-relaxed">
                                    Our solutions have helped prolific hospitals, expert surgeons and experienced doctors in winning the trust of thousands of patients. The custom strategies not only educate and impress but ensure an attractive return on investment.
                                </p>
                                <motion.button
                                    className="mt-6 px-8 py-3.5 bg-purple text-white hover:bg-lightpurple text-base sm:text-lg font-semibold rounded-full shadow-md hover:shadow-xl transition duration-300 ease-in-out"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => navigate("/projects")}
                                >
                                    View All Projects
                                </motion.button>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </motion.section>




                <motion.div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-24 mb-16 md:mb-24">

                    <div className="md:hidden">
                        <ResponsiveImageCarousel items={imageCarousel} />
                    </div>
                    <div className="hidden md:block">
                        <DesktopImageCarousel items={imageCarousel} autoChangeInterval={3000} />
                    </div>
                    <motion.div className="mt-16 sm:mt-20">
                        <div className="text-center max-w-4xl mx-auto">
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-fraunces-slab mb-4 text-gray-900">
                                Our Clients Are Some of the Most Prominent Doctors of the Nation
                            </h2>
                            <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-work-sans mb-8 max-w-3xl mx-auto leading-relaxed">
                                You could be the next. Join our network of esteemed medical professionals.
                            </p>
                            <Link to='/contact' className="bg-purple hover:bg-lightpurple text-white font-bold py-3 px-8 rounded-full shadow-md hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105 inline-block text-base">
                                Join Our Network
                            </Link>
                        </div>
                    </motion.div>
                </motion.div>

                 {/* Overview section */}
                <motion.section
                    id="overview"
                    className="flex flex-col items-center mt-16 sm:mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center font-fraunces-slab text-purple mb-8 sm:mb-12">Our Mission</h2>

                    <motion.div className="w-full max-w-4xl mx-auto">


                        <motion.div
                            className="flex flex-col h-full"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <motion.div className="text-center mb-10">
                                <h2 className="text-xl sm:text-2xl font-bold font-fraunces-slab text-gray-900 mb-6 leading-snug">Driven by a rich history of expertise and a relentless pursuit of excellence</h2>
                                <button onClick={() => navigate('/about-us')} className="text-white text-base sm:text-lg font-semibold rounded-full bg-purple hover:bg-lightpurple py-3 px-8 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                                    LEARN MORE
                                </button>

                            </motion.div>
                            <motion.div className="mt-auto space-y-4">
                                {items.map((item, index) => (
                                    <DropdownItem key={index} title={item.title} content={item.content} />
                                ))}
                            </motion.div>

                        </motion.div>


                    </motion.div>
                </motion.section>

                {/*  Service cards section */}


                <motion.section
                    id="services"
                    className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative overflow-hidden z-10 max-w-7xl mx-auto w-full"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center font-fraunces-slab text-purple mb-8">Our Services</h2>

                    {/* TextCarousel positioned as a background  */}
                    <motion.div className="text-purple text-2xl absolute top-0 left-0 right-0 bottom-0 flex items-center">
                        <TextCarousel texts={texts} speed={30} />
                    </motion.div>

                    <motion.div className="relative min-h-screen w-full max-w-2xl mx-auto flex items-center justify-center">
                        {texts2.length > 0 && texts2.map((text, index) => (
                            <TinderCard
                                ref={(ref) => (cardRefs.current[index] = ref)}
                                key={text.title}
                                onSwipe={(dir) => onSwipe(dir, text.title)}
                                onCardLeftScreen={() => onCardLeftScreen(text.title)}
                                preventSwipe={['up', 'down']}
                                className="absolute w-[90%] h-[55%] lg:h-[70%]"
                            >
                                <ServiceCard
                                    title={text.title}
                                    image={text.image}
                                />
                            </TinderCard>
                        ))}
                    </motion.div>


                </motion.section>

                {/* about section */}


                <motion.section
                    id="mission"
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16 sm:my-24 w-full">
                    <motion.div className="bg-white border border-purple/15 rounded-3xl p-6 sm:p-10 lg:p-14 shadow-xl flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">

                        <motion.div
                            className="w-full lg:w-1/2"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab text-gray-900 mb-6 leading-tight">
                                Empowering the Future of Digital Health
                                <span className="text-purple"> with Innovative Solutions</span>
                            </h2>
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-work-sans mb-8">
                                At RNA HealthTech, our mission is to revolutionize the digital health landscape by bridging the gap between cutting-edge medical innovations and their target audience. We are dedicated to creating impactful, compliant, and user-centric digital experiences that accelerate the growth and adoption of transformative health tech solutions.
                            </p>

                            <motion.div className="grid grid-cols-2 gap-4 sm:gap-6 mt-8">
                                <motion.div
                                    onClick={() => handleGifNavigation(0)}
                                    className="bg-purple/5 hover:bg-purple/10 border border-purple/10 rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer"
                                >
                                    <h3 className="text-3xl sm:text-4xl font-bold font-fraunces-slab text-purple">1+ week</h3>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-700 mt-1">Fast Prototyping</p>
                                </motion.div>
                                <motion.div
                                    onClick={() => handleGifNavigation(1)}
                                    className="bg-purple/5 hover:bg-purple/10 border border-purple/10 rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer"
                                >
                                    <h3 className="text-3xl sm:text-4xl font-bold font-fraunces-slab text-purple">20+</h3>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-700 mt-1">Technologies Used In Services</p>
                                </motion.div>
                                <motion.div onClick={() => handleGifNavigation(2)}
                                    className="bg-purple/5 hover:bg-purple/10 border border-purple/10 rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer">
                                    <h3 className="text-3xl sm:text-4xl font-bold font-fraunces-slab text-purple">99%</h3>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-700 mt-1">Accuracy Rate in Generating Targets</p>
                                </motion.div>
                                <motion.div onClick={() => handleGifNavigation(3)}
                                    className="bg-purple/5 hover:bg-purple/10 border border-purple/10 rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer">
                                    <h3 className="text-3xl sm:text-4xl font-bold font-fraunces-slab text-purple">N+</h3>
                                    <p className="text-xs sm:text-sm font-semibold text-gray-700 mt-1">Growing Satisfied Customers</p>
                                </motion.div>
                            </motion.div>

                        </motion.div>

                        {/* right side content */}

                        <motion.div className="w-full lg:w-1/2 relative">
                            <motion.div className="relative w-full h-[360px] sm:h-[450px] lg:h-[520px] bg-purple/5 border border-purple/10 rounded-2xl p-4 flex items-center justify-center">
                                <motion.div className="h-full w-full flex items-center justify-center">
                                    {renderCard(gifs[currentGifIndex], currentGifIndex)}
                                </motion.div>
                            </motion.div>
                        </motion.div>

                    </motion.div>
                </motion.section>

                {/* AI Marketing & ChatGPT Business Presence Section */}
                <motion.section
                    id="ai-marketing"
                    className="py-16 lg:py-24 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="bg-gradient-to-br from-purple/10 via-white to-lavender/30 border border-purple/20 rounded-[30px] p-6 sm:p-10 lg:p-14 shadow-xl relative overflow-hidden">
                        {/* Decorative background glow */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-purple/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-lavender/40 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

                        {/* Top Badge & Header */}
                        <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
                            <div className="inline-flex items-center space-x-2 bg-purple/10 border border-purple/20 px-4 py-1.5 rounded-full text-purple font-semibold text-xs sm:text-sm mb-4">
                                <Sparkles className="w-4 h-4 text-purple" />
                                <span>Latest Offering • AI Marketing Frontier</span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab text-gray-900 mb-4 leading-tight">
                                GOOGLE SEARCH WAS THE BEGINNING. <br className="hidden sm:inline" />
                                <span className="text-purple">AI DISCOVERY IS THE NEXT FRONTIER.</span>
                            </h2>

                            <p className="text-base sm:text-lg text-gray-600 font-work-sans-slab leading-relaxed max-w-2xl mx-auto">
                                Your next patient may find you on ChatGPT. Is your healthcare practice ready for AI-powered discovery?
                            </p>
                        </div>

                        {/* 3 Core Services Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 mb-12">
                            {/* 01. CHATGPT BUSINESS PRESENCE */}
                            <div className="bg-white/90 backdrop-blur-sm border border-purple/15 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-purple/10 flex items-center justify-center text-purple">
                                            <Bot className="w-5 h-5" />
                                        </div>
                                        <span className="text-2xl font-bold font-fraunces-slab text-purple/30">01</span>
                                    </div>
                                    <h3 className="text-lg font-bold font-fraunces-slab text-gray-900 mb-2">
                                        CHATGPT BUSINESS PRESENCE
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 font-work-sans-slab mb-4">
                                        Help healthcare businesses establish and improve their business presence on ChatGPT and AI platforms.
                                    </p>
                                    <ul className="space-y-1.5 text-xs text-gray-700 font-work-sans-slab mb-6">
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Business listing discovery & eligibility assessment</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Business claiming & verification assistance</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Domain verification & profile optimisation</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Logo, cover image & setup report</span>
                                        </li>
                                    </ul>
                                </div>
                                <button
                                    onClick={() => setIsAiModalOpen(true)}
                                    className="w-full bg-purple/10 hover:bg-purple text-purple hover:text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center space-x-1"
                                >
                                    <span>Enquire for ChatGPT Presence</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* 02. AI DISCOVERY OPTIMISATION */}
                            <div className="bg-white/90 backdrop-blur-sm border border-purple/15 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-purple/10 flex items-center justify-center text-purple">
                                            <Cpu className="w-5 h-5" />
                                        </div>
                                        <span className="text-2xl font-bold font-fraunces-slab text-purple/30">02</span>
                                    </div>
                                    <h3 className="text-lg font-bold font-fraunces-slab text-gray-900 mb-2">
                                        AI DISCOVERY OPTIMISATION
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 font-work-sans-slab mb-4">
                                        Make healthcare websites and digital identities more AI-search ready.
                                    </p>
                                    <ul className="space-y-1.5 text-xs text-gray-700 font-work-sans-slab mb-6">
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>AI-readiness website audit</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Doctor & healthcare entity optimisation</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Structured data & schema implementation</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Patient-intent FAQs & indexing checks</span>
                                        </li>
                                    </ul>
                                </div>
                                <button
                                    onClick={() => setIsAiModalOpen(true)}
                                    className="w-full bg-purple/10 hover:bg-purple text-purple hover:text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center space-x-1"
                                >
                                    <span>Enquire for AI Optimisation</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* 03. RNA AI PRESENCE GROWTH */}
                            <div className="bg-white/90 backdrop-blur-sm border border-purple/15 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-10 h-10 rounded-xl bg-purple/10 flex items-center justify-center text-purple">
                                            <TrendingUp className="w-5 h-5" />
                                        </div>
                                        <span className="text-2xl font-bold font-fraunces-slab text-purple/30">03</span>
                                    </div>
                                    <h3 className="text-lg font-bold font-fraunces-slab text-gray-900 mb-2">
                                        RNA AI PRESENCE GROWTH
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 font-work-sans-slab mb-4">
                                        A comprehensive solution to establish and strengthen healthcare brands' AI-search presence.
                                    </p>
                                    <ul className="space-y-1.5 text-xs text-gray-700 font-work-sans-slab mb-6">
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>ChatGPT Business claiming assistance</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Doctor speciality & entity optimisation</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>Schema and structured data implementation</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                                            <span>First-month optimisation & performance report</span>
                                        </li>
                                    </ul>
                                </div>
                                <button
                                    onClick={() => setIsAiModalOpen(true)}
                                    className="w-full bg-purple/10 hover:bg-purple text-purple hover:text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center space-x-1"
                                >
                                    <span>Enquire for Growth Suite</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* Target Audience & Why RNA */}
                        <div className="bg-purple/5 border border-purple/15 rounded-2xl p-6 sm:p-8 mb-10 relative z-10">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-purple block mb-2">
                                        Target Audience
                                    </span>
                                    <h4 className="text-lg sm:text-xl font-bold font-fraunces-slab text-gray-900 mb-3">
                                        Engineered for Healthcare Leaders
                                    </h4>
                                    <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-700">
                                        <span className="bg-white border border-purple/20 px-3 py-1.5 rounded-full">Individual Doctors & Specialists</span>
                                        <span className="bg-white border border-purple/20 px-3 py-1.5 rounded-full">Hospitals & Multispeciality Centres</span>
                                        <span className="bg-white border border-purple/20 px-3 py-1.5 rounded-full">Clinics & Diagnostic Centres</span>
                                        <span className="bg-white border border-purple/20 px-3 py-1.5 rounded-full">Healthcare Groups</span>
                                        <span className="bg-white border border-purple/20 px-3 py-1.5 rounded-full">Medical & Wellness Brands</span>
                                    </div>
                                </div>

                                <div className="border-t lg:border-t-0 lg:border-l border-purple/15 pt-6 lg:pt-0 lg:pl-6">
                                    <span className="text-xs font-bold uppercase tracking-wider text-purple block mb-2">
                                        Why RNA HealthTech?
                                    </span>
                                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-work-sans-slab">
                                        We combine healthcare-focused digital marketing, high-performance websites, SEO, business profile management and emerging AI-search optimisation to strengthen your digital presence.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Call to Action Bar */}
                        <div className="bg-gradient-to-r from-purple via-lightpurple to-purple text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 shadow-lg">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-bold font-fraunces-slab mb-1">
                                    Make Your Healthcare Brand Ready for AI Marketing.
                                </h3>
                                <p className="text-xs sm:text-sm text-white/90 font-work-sans-slab">
                                    Don't just build a website. Build a digital identity that is ready for the future of search.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                                <button
                                    onClick={() => setIsAiModalOpen(true)}
                                    className="bg-white text-purple hover:bg-gray-100 font-bold px-6 py-2.5 rounded-[40px] text-sm shadow-md transition-all duration-300 hover:scale-105"
                                >
                                    Enquire Now
                                </button>
                                <button
                                    onClick={() => navigate('/ai-marketing')}
                                    className="border border-white/80 hover:border-white text-white font-semibold px-5 py-2.5 rounded-[40px] text-sm transition-all duration-300"
                                >
                                    View Full AI Marketing Services ↗
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* NMC Guidelines Section */}
                <motion.section
                    id="nmc-guidelines"
                    className="py-16 lg:py-24 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="bg-gradient-to-br from-lavender/40 via-white to-purple/5 border border-purple/20 rounded-[30px] p-6 sm:p-10 lg:p-14 shadow-xl relative overflow-hidden">
                        {/* Decorative background element */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-purple/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

                        {/* Top Badge & Header */}
                        <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
                            <div className="inline-flex items-center space-x-2 bg-purple/10 border border-purple/20 px-4 py-1.5 rounded-full text-purple font-semibold text-xs sm:text-sm mb-4">
                                <ShieldCheck className="w-4 h-4 text-purple" />
                                <span>National Medical Commission (NMC) Framework</span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab text-gray-900 mb-4 leading-tight">
                                100% NMC-Compliant Healthcare Marketing
                            </h2>

                            <p className="text-base sm:text-lg text-gray-600 font-work-sans-slab leading-relaxed">
                                Grow your medical practice and patient trust without risking regulatory notices from State Medical Councils. RNA HealthTech ensures zero-risk, ethical digital communication tailored for Registered Medical Practitioners (RMPs) and hospitals across India.
                            </p>

                            {/* Direct link pill to official NMC PDF */}
                            <div className="mt-5 inline-block">
                                <a
                                    href="https://www.nmc.org.in/whats-new/download/1874"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center space-x-2 bg-purple text-white hover:bg-lightpurple px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-md transition-all duration-300 hover:scale-105"
                                >
                                    <FileText className="w-4 h-4 text-yellow-300" />
                                    <span>Read the official PDF (14 pages) ↗</span>
                                </a>
                            </div>
                        </div>

                        {/* 4 Pillars Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 relative z-10">
                            {[
                                {
                                    title: "Doctor Disclosures",
                                    desc: "Mandatory display of verified State Medical Council registration numbers and recognized degrees on all channels.",
                                    tag: "Identity Transparency"
                                },
                                {
                                    title: "Zero Superlatives",
                                    desc: "Strict elimination of claims like 'No. 1 Doctor', 'Best Hospital', or '100% Guaranteed Cure'.",
                                    tag: "Zero False Claims"
                                },
                                {
                                    title: "Educational Content",
                                    desc: "Public health awareness and science-backed advice instead of prohibited commercial patient testimonials.",
                                    tag: "Ethical Awareness"
                                },
                                {
                                    title: "Clinical Pre-Screening",
                                    desc: "Every post, video script, and ad copy vetted by our healthcare editorial desk before going live.",
                                    tag: "Pre-Audit Protocol"
                                }
                            ].map((pillar, idx) => (
                                <motion.div
                                    key={idx}
                                    className="bg-white/90 backdrop-blur-sm border border-gray-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                                >
                                    <div>
                                        <span className="text-[11px] font-bold tracking-wider uppercase text-purple bg-purple/10 px-2.5 py-1 rounded-md inline-block mb-3">
                                            {pillar.tag}
                                        </span>
                                        <h3 className="text-xl font-bold font-fraunces-slab text-gray-900 mb-2">{pillar.title}</h3>
                                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-work-sans-slab">{pillar.desc}</p>
                                    </div>
                                    <div className="mt-4 flex items-center space-x-1.5 text-xs font-semibold text-purple">
                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                        <span>NMC Verified</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Quick Comparison Box: Permitted vs Restricted */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm mb-10 relative z-10">
                            <h3 className="text-xl sm:text-2xl font-bold font-fraunces-slab text-gray-900 mb-6 text-center">
                                What NMC Allows vs. What Is Prohibited
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-green-50/60 border border-green-200 rounded-xl p-5">
                                    <div className="flex items-center space-x-2 text-green-900 font-bold mb-3 font-fraunces-slab">
                                        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                                        <span>Permitted (Ethical & Safe)</span>
                                    </div>
                                    <ul className="space-y-2 text-xs sm:text-sm text-gray-700 font-work-sans-slab">
                                        <li className="flex items-start space-x-2">
                                            <span className="text-green-600 font-bold">✓</span>
                                            <span>Doctor registration number, medical degrees, and clinic address</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <span className="text-green-600 font-bold">✓</span>
                                            <span>Science-backed disease awareness & preventive healthcare guidance</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <span className="text-green-600 font-bold">✓</span>
                                            <span>Objective explanations of procedures, technologies, and clinical risks</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-red-50/60 border border-red-200 rounded-xl p-5">
                                    <div className="flex items-center space-x-2 text-red-900 font-bold mb-3 font-fraunces-slab">
                                        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                                        <span>Prohibited (High Regulatory Risk)</span>
                                    </div>
                                    <ul className="space-y-2 text-xs sm:text-sm text-gray-700 font-work-sans-slab">
                                        <li className="flex items-start space-x-2">
                                            <span className="text-red-600 font-bold">✗</span>
                                            <span>Commercial patient video testimonials, star ratings, and reviews</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <span className="text-red-600 font-bold">✗</span>
                                            <span>Superlatives like "No. 1 Surgeon", "Best Clinic", or guaranteed cure</span>
                                        </li>
                                        <li className="flex items-start space-x-2">
                                            <span className="text-red-600 font-bold">✗</span>
                                            <span>Festive discounts, referral commissions, or package price cuts</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Bottom CTA Actions */}
                        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-purple/20 gap-4 relative z-10">
                            <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
                                Want a complete audit of your website, social media, and ads against NMC directives?
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                                <button
                                    onClick={() => navigate('/nmc-guidelines')}
                                    className="bg-purple hover:bg-lightpurple text-white font-semibold px-6 py-2.5 rounded-[40px] text-sm shadow-md transition-all duration-300 hover:scale-105 flex items-center space-x-1.5"
                                >
                                    <span>Explore Full NMC Guide</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                                <a
                                    href="https://www.nmc.org.in/whats-new/download/1874"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="border border-purple text-purple hover:bg-purple hover:text-white font-semibold px-5 py-2.5 rounded-[40px] text-sm transition-all duration-300"
                                >
                                    Official Circular PDF ↗
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Testimonials / Google Reviews section */}
                <TestimonialsSection />

                {/* Contact section */}


                <motion.section id="contact"
                    className="flex flex-col items-center text-center py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
                >
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-fraunces-slab text-purple mb-8 sm:mb-12">Contact Us</h2>

                    <motion.div className="w-full p-6 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-br from-purple/10 via-white to-lavender/30 border border-purple/20 shadow-xl">
                        <motion.div className="max-w-6xl mx-auto">
                            <motion.div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                                {/* Form section */}
                                <motion.div
                                    className="w-full lg:w-1/2 text-left bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-purple/15 order-1"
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
                                        <motion.div
                                            initial={{ opacity: 0, y: 50 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: false, amount: 0.3 }}
                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                        >

                                            <h3 className="text-2xl sm:text-3xl font-bold font-fraunces-slab text-purple mb-6">Consult for Digital Therapy</h3>

                                            <form onSubmit={handleSubmit} className="space-y-4">
                                                <div>
                                                    <label htmlFor="name" className="block text-gray-700 text-sm font-semibold mb-1.5">Name</label>
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        id="name"
                                                        required
                                                        placeholder="Type Name"
                                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm"
                                                    />
                                                </div>

                                                <div>
                                                    <label htmlFor="phone" className="block text-gray-700 text-sm font-semibold mb-1.5">Phone</label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        id="phone"
                                                        placeholder="Type Phone Number"
                                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm"
                                                    />
                                                </div>

                                                <div>
                                                    <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-1.5">Email Address</label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        id="email"
                                                        required
                                                        placeholder="Type Email Address"
                                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm"
                                                    />
                                                    <ValidationError prefix="Email" field="email" errors={state.errors} />
                                                </div>
                                                <div>
                                                    <label htmlFor="date" className="block text-gray-700 text-sm font-semibold mb-1.5">Date</label>
                                                    <input
                                                        type="date"
                                                        name="date"
                                                        id="date"
                                                        required
                                                        placeholder="Select Date"
                                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm"
                                                    />
                                                    <ValidationError prefix="Date" field="date" errors={state.errors} />
                                                </div>

                                                <div>
                                                    <label htmlFor="message" className="block text-gray-700 text-sm font-semibold mb-1.5">How can I help You?</label>
                                                    <textarea
                                                        name="message"
                                                        id="message"
                                                        placeholder="Type Description"
                                                        required
                                                        rows={3}
                                                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 text-sm focus:ring-2 focus:ring-purple focus:border-transparent outline-none bg-white transition-all shadow-sm resize-none"
                                                    ></textarea>
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="w-full bg-purple text-white font-semibold py-3.5 px-6 rounded-full hover:bg-lightpurple shadow-md transition duration-300 ease-in-out"
                                                >
                                                    Schedule Appointment
                                                </button>
                                            </form>

                                        </motion.div>)}
                                </motion.div>

                                {/* Image section */}
                                <motion.div className="w-full lg:w-1/2 flex items-center justify-center order-2">
                                    <div className="w-full h-full max-h-[520px] rounded-2xl overflow-hidden border border-purple/15 shadow-sm bg-white p-2">
                                        <img
                                            src="/images/contact.gif"
                                            alt="Doctor consultation"
                                            className="w-full h-full object-cover rounded-xl"
                                        />
                                    </div>
                                </motion.div>

                            </motion.div>
                        </motion.div>
                    </motion.div>

                </motion.section>
            </main >
            <AppointmentModal isOpen={isAiModalOpen} onClose={() => setIsAiModalOpen(false)} />
        </>
    )
}

export default Home;