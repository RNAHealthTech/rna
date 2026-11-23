import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
  Bot,
  Sparkles,
  Cpu,
  Search,
  Globe,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Building2,
  Stethoscope,
  Activity,
  Layers,
  ChevronDown,
  ShieldCheck,
  Compass,
  BarChart3,
  Network
} from 'lucide-react';
import AppointmentModal from '../components/utility/AppointmentModal';

interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

const aiServices: ServiceItem[] = [
  {
    id: 'chatgpt-business-presence',
    badge: '01',
    title: 'CHATGPT BUSINESS PRESENCE',
    tagline: 'Establish Official Authority on AI Platforms',
    description:
      'Help healthcare businesses establish and improve their business presence on ChatGPT and AI platforms.',
    icon: <Bot className="w-8 h-8 text-purple" />,
    features: [
      'Business listing discovery and eligibility assessment',
      'Business claiming and verification assistance',
      'Website/domain verification assistance',
      'Business information setup and optimisation',
      'Logo, cover image and brand information setup',
      'Website and contact details',
      'Initial profile quality check',
      'Verification and setup report'
    ]
  },
  {
    id: 'ai-discovery-optimisation',
    badge: '02',
    title: 'AI DISCOVERY OPTIMISATION',
    tagline: 'Engineered for Generative Search Engines',
    description:
      'Make healthcare websites and digital identities more AI-search ready.',
    icon: <Cpu className="w-8 h-8 text-purple" />,
    features: [
      'AI-readiness website audit',
      'Doctor and healthcare business entity optimisation',
      'Structured data and schema implementation',
      'Speciality and treatment page optimisation',
      'Doctor profile and professional information consistency',
      'Patient-intent FAQs and content optimisation',
      'Technical indexing and crawlability checks',
      'Initial AI discovery benchmark'
    ]
  },
  {
    id: 'rna-ai-presence-growth',
    badge: '03',
    title: 'RNA AI PRESENCE GROWTH',
    tagline: 'End-to-End Turnkey Healthcare AI Ecosystem',
    description:
      "A comprehensive solution to establish and strengthen healthcare brands' AI-search presence.",
    icon: <TrendingUp className="w-8 h-8 text-purple" />,
    features: [
      'ChatGPT Business claiming assistance',
      'Business verification assistance',
      'Business profile setup',
      'Website AI-readiness audit',
      'Doctor speciality and entity optimisation',
      'Schema and structured data implementation',
      'Initial discovery benchmarking',
      'First-month optimisation',
      'Performance report'
    ]
  }
];

const targetAudiences = [
  {
    icon: <Stethoscope className="w-7 h-7 text-purple" />,
    title: 'Individual Doctors & Specialists',
    description:
      'Ensure your credentials, super-speciality mastery, clinic timings, and hospital attachments are accurately cited when patients ask AI assistants for recommendations.'
  },
  {
    icon: <Building2 className="w-7 h-7 text-purple" />,
    title: 'Hospitals & Multispeciality Centres',
    description:
      'Build unassailable entity authority for emergency services, advanced surgical departments, and institutional excellence across generative search engines.'
  },
  {
    icon: <Activity className="w-7 h-7 text-purple" />,
    title: 'Clinics & Diagnostic Centres',
    description:
      'Capture local patient discovery for scans, pathology, daycare procedures, and walk-in consultations through structured local AI knowledge graphs.'
  },
  {
    icon: <Network className="w-7 h-7 text-purple" />,
    title: 'Healthcare Groups & Hospital Chains',
    description:
      'Coordinate multi-location verification, brand entity consolidation, and uniform clinician listings across national healthcare footprints.'
  },
  {
    icon: <Globe className="w-7 h-7 text-purple" />,
    title: 'Medical & Wellness Brands',
    description:
      'Establish verifiable product credibility, science-backed content authority, and brand citations on next-generation conversational AI platforms.'
  }
];

const whyRnaPoints = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-purple" />,
    title: 'Healthcare-Exclusive Expertise',
    description:
      'We understand medical nomenclature, patient decision journeys, and regulatory boundaries (including strict NMC ethical guidelines).'
  },
  {
    icon: <Layers className="w-6 h-6 text-purple" />,
    title: 'Deep Entity & Schema Architecture',
    description:
      'We build deep JSON-LD Knowledge Graphs linking doctor degrees, institutional affiliations, and medical specialties directly into LLM retrieval indexes.'
  },
  {
    icon: <Compass className="w-6 h-6 text-purple" />,
    title: 'Cross-Engine AI Visibility',
    description:
      'Optimised not only for ChatGPT, but across Perplexity, Google Gemini, Apple Intelligence, and Microsoft Copilot.'
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-purple" />,
    title: 'Comprehensive Verification & Tracking',
    description:
      'From official domain ownership verification to ongoing discovery benchmark reporting, we handle technical execution from start to finish.'
  }
];

const faqs = [
  {
    question: 'How do patients use ChatGPT to find healthcare providers?',
    answer:
      'Patients increasingly ask conversational AI queries such as "Who is the best pediatric neurologist near me?", "What should I look for in a knee replacement surgeon?", or "Which clinic in Delhi offers advanced FESS sinus surgery?". If your digital presence lacks verified entity schemas and structured indexing, conversational AI engines cannot reference your practice.'
  },
  {
    question: 'What is the difference between traditional SEO and AI Discovery Optimisation?',
    answer:
      'Traditional SEO targets keyword rankings on search result pages with ten blue links. AI Discovery Optimisation (GEO - Generative Engine Optimisation) focuses on knowledge graph structuring, entity verification, doctor credentials consistency, and citation readiness so large language models trust your practice as an authoritative clinical source.'
  },
  {
    question: 'How does business claiming on ChatGPT work?',
    answer:
      'OpenAI and partner data ecosystems enable eligible businesses to claim, verify domain ownership, provide verified operational details, and maintain authentic branding. RNA HealthTech guides you through the full eligibility assessment, technical verification, and quality-checking process.'
  },
  {
    question: 'Does this comply with medical ethics and NMC regulations?',
    answer:
      'Yes, 100%. Our AI discovery frameworks strictly follow truthful entity disclosure, registered degree verification, and educational content models without deceptive claims, prohibited testimonials, or commercial exaggerations.'
  }
];

const AiDiscovery: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <>
      <Helmet>
        <title>ChatGPT Business Presence & AI Marketing Services | RNA HealthTech</title>
        <meta
          name="description"
          content="Your next patient may find you on ChatGPT. Establish official ChatGPT business presence, schema entity optimisation, and healthcare AI marketing discovery with RNA HealthTech."
        />
        <meta
          name="keywords"
          content="chatgpt business presence, ai marketing optimisation, healthcare ai search, digital marketing for doctors, generative engine optimisation, medical entity schema, rna healthtech"
        />
        <link rel="canonical" href="https://rnahealthtech.com/ai-marketing" />

        {/* Open Graph Tags */}
        <meta property="og:title" content="ChatGPT Business Presence & AI Marketing | RNA HealthTech" />
        <meta
          property="og:description"
          content="Google search was the beginning. AI discovery is the next frontier. Make your healthcare practice ready for AI-powered discovery."
        />
        <meta property="og:url" content="https://rnahealthtech.com/ai-marketing" />
        <meta property="og:type" content="website" />

        {/* Schema */}
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "ChatGPT Business Presence & AI Marketing Optimisation",
            "provider": {
              "@type": "Organization",
              "name": "RNA HealthTech",
              "url": "https://rnahealthtech.com"
            },
            "description": "Comprehensive healthcare AI search optimisation, ChatGPT business claiming, schema markup, and medical entity verification.",
            "serviceType": "Healthcare AI Marketing and Generative Engine Optimisation",
            "areaServed": {
              "@type": "Country",
              "name": "India"
            }
          }
        `}</script>
      </Helmet>

      <div className="bg-white min-h-screen font-work-sans-slab text-gray-800">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-purple/10 via-lavender/30 to-white pt-32 pb-20 lg:pt-40 lg:pb-28">
          {/* Ambient decorative glowing orbs */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-purple/20 to-lavender/40 blur-[120px] pointer-events-none rounded-full" />
          <div className="absolute top-10 right-10 w-72 h-72 bg-purple/10 blur-[90px] pointer-events-none rounded-full" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-md border border-purple/30 px-5 py-2 rounded-full text-purple font-semibold text-xs sm:text-sm shadow-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-purple animate-pulse" />
              <span>Next-Generation AI Healthcare Marketing & Discovery</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-bold font-fraunces-slab text-gray-900 tracking-tight max-w-5xl mx-auto leading-tight sm:leading-tight lg:leading-tight mb-6"
            >
              GOOGLE SEARCH WAS THE BEGINNING.{' '}
              <span className="text-purple block mt-2 sm:inline sm:mt-0">
                AI DISCOVERY IS THE NEXT FRONTIER.
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto font-work-sans-slab leading-relaxed mb-10"
            >
              Your next patient may find you on ChatGPT. Is your healthcare practice ready for
              AI-powered discovery?
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
            >
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto bg-purple hover:bg-lightpurple text-white font-bold py-3.5 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-base"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#services"
                className="w-full sm:w-auto bg-white hover:bg-gray-50 border border-purple/30 text-purple font-semibold py-3.5 px-8 rounded-full shadow-sm hover:shadow transition-all duration-300 text-base"
              >
                Explore AI Marketing Services
              </a>
            </motion.div>

            {/* Feature Highlights Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-14 pt-8 border-t border-purple/10 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gray-600 font-medium"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple" />
                <span>ChatGPT Business Listing Setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple" />
                <span>Doctor & Hospital Entity Schemas</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple" />
                <span>Generative Search Readiness</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-purple" />
                <span>100% Medical Ethics Compliant</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* COMPARISON CALLOUT: TRADITIONAL SEARCH VS AI DISCOVERY */}
        <section className="py-16 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest font-bold text-purple bg-purple/10 px-3.5 py-1 rounded-full">
                The Shift in Patient Search Behavior
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-fraunces-slab text-gray-900 mt-4 mb-4">
                How Patients Are Choosing Doctors in the Age of AI
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Patients are moving away from sorting through pages of sponsored ads. They now ask conversational AI directly for the most qualified specialist.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* Yesterday */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                      The Old Model
                    </span>
                    <Search className="w-5 h-5 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold font-fraunces-slab text-gray-800 mb-3">
                    Keywords & Blue Links
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    Patients typed fragmented phrases like <em className="text-gray-700">"cardiologist Delhi"</em> into a search bar, navigated cluttered directories, and had to guess which clinic had genuine clinical expertise.
                  </p>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-4 text-xs text-gray-500 font-mono">
                  Search query: "best ortho surgeon near me" → 10 ad links + directory portals
                </div>
              </div>

              {/* Today & Tomorrow */}
              <div className="bg-gradient-to-br from-purple/10 via-white to-lavender/30 border border-purple/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple/10 rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple bg-purple/20 px-3 py-1 rounded-full flex items-center space-x-1">
                      <Sparkles className="w-3.5 h-3.5 text-purple" />
                      <span>The Next Frontier</span>
                    </span>
                    <Bot className="w-6 h-6 text-purple" />
                  </div>
                  <h3 className="text-xl font-bold font-fraunces-slab text-gray-900 mb-3">
                    Conversational AI Recommendations
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    Patients have deep natural conversations with ChatGPT: <strong className="text-purple">"My father has bilateral knee arthritis and diabetes. Which surgeon in South Delhi has proven experience with robotic joint replacements?"</strong>
                  </p>
                </div>
                <div className="bg-white/90 backdrop-blur-sm border border-purple/20 rounded-xl p-4 text-xs text-gray-800">
                  <span className="font-semibold text-purple">AI Answer:</span> "Dr. [Your Name] is European board-certified with verified robotics credentials at [Your Hospital]..."
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 CORE SERVICES SECTION */}
        <section id="services" className="py-20 lg:py-28 bg-gradient-to-b from-white via-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest font-bold text-purple bg-purple/10 px-3.5 py-1 rounded-full">
                Core Service Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab text-gray-900 mt-4 mb-4">
                Our AI Marketing Healthcare Services
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">
                Engineered to establish your clinical authority, claim verified brand profiles, and optimize your healthcare entities for conversational AI engines.
              </p>
            </div>

            {/* Services Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {aiServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-white rounded-3xl border border-purple/20 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative group hover:border-purple/50"
                >
                  {/* Card top banner */}
                  <div className="p-8 pb-4">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-purple/10 flex items-center justify-center border border-purple/20 group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </div>
                      <span className="text-3xl font-extrabold font-fraunces-slab text-purple/30 group-hover:text-purple/50 transition-colors">
                        {service.badge}
                      </span>
                    </div>

                    <span className="text-xs font-bold uppercase tracking-wider text-purple block mb-1">
                      {service.tagline}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-fraunces-slab text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <div className="h-px bg-gradient-to-r from-transparent via-purple/20 to-transparent mb-6" />

                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                      What We Deliver:
                    </h4>
                    <ul className="space-y-3 text-xs sm:text-sm text-gray-700 font-work-sans-slab mb-8">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start space-x-2.5">
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card footer CTA */}
                  <div className="p-8 pt-0">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="w-full bg-purple/10 hover:bg-purple text-purple hover:text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm shadow-sm hover:shadow"
                    >
                      <span>Enquire for {service.title.split(' ')[0]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TARGET AUDIENCE SECTION */}
        <section className="py-20 bg-lavender/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest font-bold text-purple bg-purple/10 px-3.5 py-1 rounded-full">
                Tailored for Healthcare
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab text-gray-900 mt-4 mb-4">
                Who Needs AI Marketing Optimisation?
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">
                From solo clinical consultants to national hospital networks, our framework is designed for every tier of the modern medical ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {targetAudiences.map((audience, index) => (
                <motion.div
                  key={audience.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white p-7 rounded-2xl border border-purple/15 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple/10 flex items-center justify-center mb-4">
                    {audience.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-fraunces-slab text-gray-900 mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {audience.description}
                  </p>
                </motion.div>
              ))}

              {/* Special Summary Card */}
              <div className="bg-gradient-to-br from-purple to-lightpurple text-white p-7 rounded-2xl shadow-md flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-3 py-1 rounded-full inline-block mb-3">
                    Future-Ready Strategy
                  </span>
                  <h3 className="text-xl font-bold font-fraunces-slab mb-2">
                    First-Mover Advantage in Healthcare
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    The healthcare practices that structure their data for AI discovery today will become the permanent reference sources for LLMs tomorrow.
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 bg-white text-purple hover:bg-gray-100 font-bold py-2.5 px-5 rounded-full text-sm transition-all duration-300 flex items-center justify-center space-x-2 self-start"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* WHY RNA HEALTHTECH SECTION */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Heading and summary statement */}
              <div className="lg:col-span-5">
                <span className="text-xs uppercase tracking-widest font-bold text-purple bg-purple/10 px-3.5 py-1 rounded-full">
                  Why RNA HealthTech?
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab text-gray-900 mt-4 mb-6 leading-tight">
                  The Pioneers of Healthcare Digital Growth
                </h2>
                <p className="text-base sm:text-lg text-gray-700 font-work-sans-slab leading-relaxed mb-6">
                  We combine healthcare-focused digital marketing, high-performance websites, SEO, business profile management and emerging AI-search optimisation to strengthen your digital presence.
                </p>
                <div className="p-5 rounded-2xl bg-purple/5 border border-purple/20 text-sm text-gray-700">
                  <strong className="text-purple block mb-1">Zero Tech Hassle:</strong>
                  Our engineers and healthcare SEO specialists handle every technical schema, DNS verification, and metadata requirement directly on your behalf.
                </div>
              </div>

              {/* Right Column: 4 Core Pillars */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {whyRnaPoints.map((point) => (
                  <div
                    key={point.title}
                    className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80 hover:border-purple/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg bg-purple/10 flex items-center justify-center mb-4">
                      {point.icon}
                    </div>
                    <h3 className="text-base font-bold font-fraunces-slab text-gray-900 mb-2">
                      {point.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="py-20 bg-gray-50 border-t border-gray-200/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-widest font-bold text-purple bg-purple/10 px-3.5 py-1 rounded-full">
                Got Questions?
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-fraunces-slab text-gray-900 mt-4 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Everything you need to know about ChatGPT business presence and healthcare AI discovery.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between space-x-4 focus:outline-none"
                    >
                      <span className="font-bold font-fraunces-slab text-gray-900 text-base sm:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-purple shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="px-5 sm:px-6 pb-6 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-4"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* MAIN CALL TO ACTION SECTION */}
        <section className="py-20 lg:py-24 bg-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-purple via-lightpurple to-purple text-white rounded-3xl p-8 sm:p-12 lg:p-16 text-center shadow-2xl relative overflow-hidden">
              {/* Background ambient pattern */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-black/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-3xl mx-auto">
                <span className="inline-block bg-white/20 text-white font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                  Ready For The Next Frontier?
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-fraunces-slab tracking-tight mb-6 leading-tight">
                  Make Your Healthcare Brand Ready for AI Marketing.
                </h2>

                <p className="text-lg sm:text-xl text-white/90 font-work-sans-slab mb-10 leading-relaxed">
                  Don't just build a website. Build a digital identity that is ready for the future of search.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full sm:w-auto bg-white hover:bg-gray-100 text-purple font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-base sm:text-lg flex items-center justify-center space-x-2"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-5 h-5 text-purple" />
                  </button>
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto border-2 border-white/80 hover:border-white text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 text-base"
                  >
                    Contact Team
                  </Link>
                </div>

                <div className="mt-10 pt-8 border-t border-white/20 text-xs sm:text-sm text-white/80 flex flex-wrap items-center justify-center gap-6">
                  <span>Official Website: <strong>www.rnahealthtech.com</strong></span>
                  <span>•</span>
                  <span>Direct Consultation: <strong>+91 9311666193</strong></span>
                  <span>•</span>
                  <span>Email: <strong>contact@rnahealthtech.com</strong></span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Booking / Enquiry Modal */}
      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default AiDiscovery;
