'use client'

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ChevronDown, Globe, X, Hammer, Wrench, Truck, Building, Check } from 'lucide-react';
import Image from 'next/image';
import Whatsapp from '@/components/Whatsapp';
import ProjectsPortfolio from '@/components/ProjectsPortfolio';
// Content in both languages
const content = {
  en: {
    nav: {
      about: "About",  
      services: "Services",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      title: "Building Dreams",
      subtitle: "in Paradise",
      description: "Leading Construction Company & Builder in Bocas del Toro, Panama",
      cta: "Our Services",
      work: "View Projects"
    },
    about: {
      title: "Your Trusted Builder in Bocas del Toro",
      subtitle: "More Than a Construction Company",
      description: "At Wolff Construction Group, we are your project development partner in Bocas del Toro. We combine engineering precision, regulatory expertise, and high-performance construction systems to deliver durable, code-compliant, and investment-grade projects.",
      intro: "Wolff Construction Group is a full-service construction company in Bocas del Toro, providing turnkey building, engineering, and permitting solutions for residential, commercial, and marine developments. As a trusted contractor and builder in Bocas del Toro, we manage projects from the first concept drawing to final construction delivery.",
      specialties: "We specialize in:",
      specialtyList: [
        "Luxury homes & villas",
        "Condominium buildings",
        "Commercial developments",
        "Over-the-water & coastal construction",
        "Structural concrete & excavation services"
      ],
      benefits: "Our clients benefit from one accountable contractor, transparent execution, and predictable construction timelines in one of Panama's most dynamic real estate markets."
    },
    whyChoose: {
      title: "Why Choose Wolff Construction Group",
      items: [
        "Licensed builder & general contractor in Bocas del Toro",
        "Turnkey construction from concept to completion",
        "In-house concrete, rebar & excavation divisions",
        "Heavy machinery fleet available on demand",
        "Expert in coastal & over-water construction",
        "Full permitting, environmental & legal support",
        "Authorized on-site supervision",
        "Transparent contracts & fixed-budget execution"
      ]
    },
    services: {
      title: "Our Construction Services",
      subtitle: "Complete Solutions in Bocas del Toro",
      concept: {
        title: "Concept Design, Engineering & Permitting",
        description: "We guide your project from initial idea to fully approved construction-ready plans.",
        items: [
          "Concept design",
          "Architectural drawings",
          "Structural analysis & engineering",
          "Soil studies & geotechnical reports",
          "Percolation studies",
          "Electrical engineering",
          "Plumbing plans",
          "Environmental impact studies (EIA)",
          "Government plan approvals",
          "Construction permits",
          "Job-site authorized supervision"
        ],
        compliance: "Fully compliant with Panamanian building codes & MiAmbiente regulations. Optimized for residential, commercial & tourism developments in Bocas del Toro."
      },
      construction: {
        title: "General Construction",
        description: "As an experienced builder in Bocas del Toro, we deliver complete structural and architectural construction services.",
        items: [
          "Single-family homes",
          "Luxury villas",
          "Condominium & apartment buildings",
          "Commercial buildings",
          "Mixed-use developments",
          "Over-the-water constructions & marine structures"
        ],
        note: "From foundation to finishes, we build structures engineered for tropical climate, seismic protection, and marine exposure."
      },
      concrete: {
        title: "Structural Concrete & Reinforcement",
        description: "We operate a full structural concrete and rebar division, ensuring top-level quality control for every project.",
        items: [
          "Rebar stirrups fabrication",
          "Rebar bending services",
          "Tied rebar cages per structural specs",
          "Concrete delivery per engineered mix designs",
          "Structural concrete fibers",
          "Concrete additives & corrosion protectors",
          "Concrete pumping services",
          "Concrete forms & formwork systems"
        ],
        features: [
          "Seismic-resistant structural systems",
          "Coastal corrosion protection",
          "High-load structural performance"
        ]
      },
      excavation: {
        title: "Excavation & Heavy Equipment",
        description: "We provide complete excavation services for foundations, roads, and infrastructure using professional machinery.",
        fleet: "Available fleet:",
        fleetItems: [
          "Caterpillar 307.5 or similar",
          "Caterpillar 305.5 or similar",
          "Caterpillar 301 or similar",
          "Caterpillar 320 or similar",
          "Manitou loader",
          "Manitou forklift",
          "Manitou height work platform"
        ],
        services: "Excavation services include:",
        serviceItems: [
          "Foundation excavation",
          "Earthworks & land shaping",
          "Roads & access construction",
          "Drainage systems",
          "Retaining walls & slope stabilization"
        ]
      },
      topography: {
        title: "Topography, Elevations & Legal Land Services",
        description: "We ensure that every project begins with complete legal and geometric accuracy.",
        items: [
          "Topographic plans",
          "Elevations & contour mapping",
          "On-site placements & staking",
          "Land segregations",
          "Public Registry processing"
        ],
        benefits: [
          "Essential for permits in Bocas del Toro",
          "Prevents boundary disputes & elevation errors",
          "Guarantees legal construction compliance"
        ]
      }
    },
    industries: {
      title: "Industries & Projects We Build",
      list: [
        "Residential real estate developments",
        "Luxury waterfront villas",
        "Condominiums & apartment projects",
        "Commercial & retail buildings",
        "Hotels, eco-resorts & tourism infrastructure",
        "Roads, accesses & site infrastructure",
        "Marine & over-the-water construction"
      ]
    },
    quality: {
      title: "Quality, Safety & Environmental Commitment",
      description: "Every Wolff Construction Group project follows:",
      items: [
        "Structural engineering compliance",
        "Environmental protection standards",
        "Occupational safety regulations",
        "Seismic-resistant design systems",
        "Marine-grade corrosion protection"
      ],
      tagline: "We build for decades of durability, not short-term shortcuts."
    },
    serviceAreas: {
      title: "Service Areas",
      description: "We proudly operate as a construction company and contractor in Bocas del Toro, including:",
      areas: [
        "Isla Colón",
        "Big Creek",
        "Saigon Bay",
        "Bluff Beach",
        "Carenero Island",
        "Mainland Bocas del Toro"
      ]
    },
    projects: {
      title: "Our Portfolio",
      subtitle: "Building Excellence Across Bocas del Toro"
    },
    contact: {
      title: "Let's Build Together",
      subtitle: "Get in Touch",
      phone: "Phone",
      email: "Email",
      location: "Location",
      whatsapp: "Contact via WhatsApp"
    },
    footer: {
      copyright: "© 2026 Wolff Construction Group. All rights reserved."
    }
  },
  es: {
    nav: {
      about: "Nosotros",
      services: "Servicios",
      projects: "Proyectos",
      contact: "Contacto"
    },
    hero: {
      title: "Empresa Constructora Líder",
      subtitle: "en Bocas",
      description: "Soluciones completas de construcción, ingeniería y permisos para desarrollos residenciales, comerciales y marinos",
      cta: "Nuestros Servicios",
      work: "Ver Proyectos"
    },
    about: {
      title: "Su Constructor de Confianza en Bocas del Toro",
      subtitle: "Más Que una Empresa Constructora",
      description: "En Wolff Construction Group, somos su socio de desarrollo de proyectos en Bocas del Toro. Combinamos precisión de ingeniería, experiencia regulatoria y sistemas de construcción de alto rendimiento para entregar proyectos duraderos, conformes al código y de grado de inversión.",
      intro: "Wolff Construction Group es una empresa constructora de servicio completo en Bocas del Toro, que ofrece soluciones llave en mano de construcción, ingeniería y permisos para desarrollos residenciales, comerciales y marinos. Como contratista y constructor de confianza en Bocas del Toro, gestionamos proyectos desde el primer dibujo conceptual hasta la entrega final de la construcción.",
      specialties: "Nos especializamos en:",
      specialtyList: [
        "Casas y villas de lujo",
        "Edificios de condominios",
        "Desarrollos comerciales",
        "Construcción sobre el agua y costera",
        "Servicios de concreto estructural y excavación"
      ],
      benefits: "Nuestros clientes se benefician de un contratista responsable, ejecución transparente y plazos de construcción predecibles en uno de los mercados inmobiliarios más dinámicos de Panamá."
    },
    whyChoose: {
      title: "Por Qué Elegir Wolff Construction Group",
      items: [
        "Constructor y contratista general licenciado en Bocas del Toro",
        "Construcción llave en mano desde el concepto hasta la finalización",
        "Divisiones internas de concreto, varilla y excavación",
        "Flota de maquinaria pesada disponible bajo demanda",
        "Expertos en construcción costera y sobre el agua",
        "Soporte completo de permisos, ambiental y legal",
        "Supervisión autorizada en sitio",
        "Contratos transparentes y ejecución de presupuesto fijo"
      ]
    },
    services: {
      title: "Nuestros Servicios de Construcción",
      subtitle: "Soluciones Completas en Bocas del Toro",
      concept: {
        title: "Diseño Conceptual, Ingeniería y Permisos",
        description: "Guiamos su proyecto desde la idea inicial hasta los planos aprobados listos para construcción.",
        items: [
          "Diseño conceptual",
          "Planos arquitectónicos",
          "Análisis estructural e ingeniería",
          "Estudios de suelo e informes geotécnicos",
          "Estudios de percolación",
          "Ingeniería eléctrica",
          "Planos de plomería",
          "Estudios de impacto ambiental (EIA)",
          "Aprobaciones gubernamentales de planos",
          "Permisos de construcción",
          "Supervisión autorizada en sitio"
        ],
        compliance: "Totalmente conforme con los códigos de construcción panameños y regulaciones de MiAmbiente. Optimizado para desarrollos residenciales, comerciales y turísticos en Bocas del Toro."
      },
      construction: {
        title: "Construcción General",
        description: "Como constructor experimentado en Bocas del Toro, entregamos servicios completos de construcción estructural y arquitectónica.",
        items: [
          "Casas unifamiliares",
          "Villas de lujo",
          "Edificios de condominios y apartamentos",
          "Edificios comerciales",
          "Desarrollos de uso mixto",
          "Construcciones sobre el agua y estructuras marinas"
        ],
        note: "Desde la fundación hasta los acabados, construimos estructuras diseñadas para clima tropical, protección sísmica y exposición marina."
      },
      concrete: {
        title: "Concreto Estructural y Refuerzo",
        description: "Operamos una división completa de concreto estructural y varilla, asegurando control de calidad de alto nivel para cada proyecto.",
        items: [
          "Fabricación de estribos de varilla",
          "Servicios de doblado de varilla",
          "Jaulas de varilla atadas según especificaciones estructurales",
          "Entrega de concreto según diseños de mezcla ingenierizados",
          "Fibras de concreto estructural",
          "Aditivos de concreto y protectores de corrosión",
          "Servicios de bombeo de concreto",
          "Formas y sistemas de encofrado de concreto"
        ],
        features: [
          "Sistemas estructurales resistentes a sismos",
          "Protección contra corrosión costera",
          "Rendimiento estructural de alta carga"
        ]
      },
      excavation: {
        title: "Excavación y Equipo Pesado",
        description: "Proporcionamos servicios completos de excavación para fundaciones, caminos e infraestructura utilizando maquinaria profesional.",
        fleet: "Flota disponible:",
        fleetItems: [
          "Caterpillar 307.5 o similar",
          "Caterpillar 305.5 o similar",
          "Caterpillar 301 o similar",
          "Caterpillar 320 o similar",
          "Cargador Manitou",
          "Montacargas Manitou",
          "Plataforma de trabajo en altura Manitou"
        ],
        services: "Los servicios de excavación incluyen:",
        serviceItems: [
          "Excavación de fundación",
          "Movimiento de tierra y conformación de terreno",
          "Construcción de caminos y accesos",
          "Sistemas de drenaje",
          "Muros de contención y estabilización de taludes"
        ]
      },
      topography: {
        title: "Topografía, Elevaciones y Servicios Legales de Terreno",
        description: "Nos aseguramos de que cada proyecto comience con precisión legal y geométrica completa.",
        items: [
          "Planos topográficos",
          "Elevaciones y mapeo de contornos",
          "Ubicaciones en sitio y estacado",
          "Segregaciones de terreno",
          "Procesamiento de Registro Público"
        ],
        benefits: [
          "Esencial para permisos en Bocas del Toro",
          "Previene disputas de límites y errores de elevación",
          "Garantiza cumplimiento legal de construcción"
        ]
      }
    },
    industries: {
      title: "Industrias y Proyectos Que Construimos",
      list: [
        "Desarrollos inmobiliarios residenciales",
        "Villas frente al mar de lujo",
        "Proyectos de condominios y apartamentos",
        "Edificios comerciales y minoristas",
        "Hoteles, eco-resorts e infraestructura turística",
        "Caminos, accesos e infraestructura de sitio",
        "Construcción marina y sobre el agua"
      ]
    },
    quality: {
      title: "Compromiso con Calidad, Seguridad y Medio Ambiente",
      description: "Cada proyecto de Wolff Construction Group sigue:",
      items: [
        "Cumplimiento de ingeniería estructural",
        "Estándares de protección ambiental",
        "Regulaciones de seguridad ocupacional",
        "Sistemas de diseño resistentes a sismos",
        "Protección contra corrosión de grado marino"
      ],
      tagline: "Construimos para décadas de durabilidad, no atajos a corto plazo."
    },
    serviceAreas: {
      title: "Áreas de Servicio",
      description: "Operamos con orgullo como empresa constructora y contratista en Bocas del Toro, incluyendo:",
      areas: [
        "Isla Colón",
        "Big Creek",
        "Bahía Saigón",
        "Playa Bluff",
        "Isla Carenero",
        "Bocas del Toro continental"
      ]
    },
    projects: {
      title: "Nuestro Portafolio",
      subtitle: "Construyendo Excelencia en Bocas del Toro"
    },
    contact: {
      title: "Construyamos Juntos",
      subtitle: "Ponte en Contacto",
      phone: "Teléfono",
      email: "Correo",
      location: "Ubicación",
      whatsapp: "Contactar por WhatsApp"
    },
    footer: {
      copyright: "© 2026 Wolff Construction Group. Todos los derechos reservados."
    }
  }
};


// Service images mapping
const serviceImages = {
  concept: '/construction/Constru1.jpg',
  construction: '/construction/Constru2.jpg',
  concrete: '/construction/Constru3.jpg',
  excavation: '/construction/Constru4.jpg',
  topography: '/construction/Constru5.jpg'
};



export default function WolffConstruction() {
  const [lang, setLang] = useState('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = content[lang];

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.95]);

  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const menuItems = [
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact }
  ];

  // Add this function at the top of your Navbar component
const handleSmoothScroll = (href) => {
  // For mobile: close menu first
  if (isMenuOpen) setIsMenuOpen(false);
  
  // Find the target section
  const targetSection = document.querySelector(href);
  if (targetSection) {
    // Smooth scroll to it
    targetSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
};

  return (
    <div className="min-h-screen bg-[#013853] text-[#eeeeee] relative">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 w-full z-50 bg-gradient-to-b from-[#013853] to-transparent backdrop-blur-sm"
        ref={navRef}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-4"
          >
            <Image src="/logoB.png" alt="Wolff Construction" width={48} height={48} className="h-12 w-auto" />
            <h2 className='font-bold hidden md:block' style={{ fontFamily: 'Montserrat, sans-serif' }}>WOLFF CONSTRUCTION</h2>
          </motion.div>
          
          <div className="md:hidden flex items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#eeeeee]/10 hover:bg-[#eeeeee]/20 transition-colors duration-300"
            >
              <Globe size={16} />
              <span className="text-sm font-medium">{lang === 'en' ? 'ES' : 'EN'}</span>
            </motion.button>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-8 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
             {menuItems.map(item => (
  <motion.button 
    key={item.href}
    onClick={() => handleSmoothScroll(item.href)}
    className="hover:text-white transition-colors duration-300 cursor-pointer"
    whileHover={{ y: -2 }}
    transition={{ type: "spring", stiffness: 400, damping: 10 }}
  >
    {item.label}
  </motion.button>
))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#eeeeee]/10 hover:bg-[#eeeeee]/20 transition-colors duration-300"
            >
              <Globe size={16} />
              <span className="text-sm font-medium">{lang === 'en' ? 'ES' : 'EN'}</span>
            </motion.button>
          </div>

          <motion.button
            className="md:hidden flex items-center justify-center w-10 h-10 relative"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              initial={false}
              animate={isMenuOpen ? "open" : "closed"}
              className="relative w-6 h-6"
            >
              <motion.span
                className="absolute block w-6 h-0.5 bg-white"
                style={{ top: "20%", left: "50%", x: "-50%", y: "-50%" }}
                variants={{
                  closed: { rotate: 0, y: -4 },
                  open: { rotate: 45, y: 0 }
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute block w-6 h-0.5 bg-white"
                style={{ top: "50%", left: "50%", x: "-50%", y: "-50%" }}
                variants={{
                  closed: { opacity: 1 },
                  open: { opacity: 0 }
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="absolute block w-6 h-0.5 bg-white"
                style={{ top: "80%", left: "50%", x: "-50%", y: "-50%" }}
                variants={{
                  closed: { rotate: 0, y: 4 },
                  open: { rotate: -45, y: 0 }
                }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          </motion.button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-40 md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />
              
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="md:hidden bg-[#013853]/95 backdrop-blur-sm border-t border-[#eeeeee]/10 relative z-50"
              >
                <div className="px-6 py-8 flex flex-col gap-8 items-center text-center">
                  {menuItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      className="text-lg z-100 hover:text-white transition-colors duration-300 py-2 w-full max-w-xs"
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setIsMenuOpen(false)}
                      whileHover={{ scale: 1.05 }}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#013853]/50 to-[#013853]" />
        <Image
          src="/hero.avif"
          alt="Construction"
          fill
          className="object-cover"
          priority
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 px-6 max-w-5xl py-4"
        >
          <div className="absolute inset-0 -z-10 rounded-3xl pointer-events-none opacity-80 bg-[radial-gradient(circle,_rgba(1,56,83,0.65)_0%,_rgba(1,56,83,0.0)_90%)]" />

          <div className="text-center">
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {t.hero.title}
              <br />
              {t.hero.subtitle}
            </h1>

            <p
              className="text-lg md:text-xl lg:text-2xl mb-8 text-[#eeeeee]/90 max-w-3xl mx-auto"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-[#eeeeee] text-[#013853] px-8 py-4 rounded-full font-semibold text-lg hover:bg-white transition-colors duration-300"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {t.hero.cta}
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-[#eeeeee] text-[#013853] px-8 py-4 rounded-full font-semibold text-lg hover:bg-white transition-colors duration-300"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                {t.hero.work}
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        >
          <ChevronDown size={32} className="text-[#eeeeee]/60" />
        </motion.div>
      </motion.section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-[#eeeeee] text-[#013853] relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex justify-center mb-12"
          >
            <Image src="/logo.png" alt="Wolff Construction" width={64} height={64} className="h-16 w-auto" />
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-12 mb-16"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {t.about.title}
              </h2>
              <h3 className="text-2xl font-semibold mb-4 text-[#013853]/80" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {t.about.subtitle}
              </h3>
              <p className="text-lg leading-relaxed mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {t.about.description}
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <p className="text-lg leading-relaxed mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {t.about.intro}
              </p>
              <p className="font-semibold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {t.about.specialties}
              </p>
              <ul className="space-y-2 mb-6">
                {t.about.specialtyList.map((item, index) => (
                  <li key={index} className="flex items-start gap-3" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#013853]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          <motion.p
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-lg leading-relaxed max-w-4xl mx-auto text-center"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            {t.about.benefits}
          </motion.p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {t.whyChoose.title}
          </motion.h2>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {t.whyChoose.items.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#eeeeee]/5 border border-[#eeeeee]/10 rounded-xl p-6 hover:bg-[#eeeeee]/10 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <Check className="w-6 h-6 text-[#eeeeee] flex-shrink-0 mt-1" />
                  <p className="text-[#eeeeee]/90" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {item}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-[#eeeeee] text-[#013853]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold mb-4" 
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {t.services.title}
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-xl text-[#013853]/80" 
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              {t.services.subtitle}
            </motion.p>
          </motion.div>

          {/* Service 1: Concept */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={fadeInUp} className="order-2 md:order-1">
                <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {t.services.concept.title}
                </h3>
                <p className="text-lg mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {t.services.concept.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {t.services.concept.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#013853] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-[#013853]/70 italic" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {t.services.concept.compliance}
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="order-1 md:order-2 relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src={serviceImages.concept}
                  alt="Concept and Permits"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Service 2: Construction */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={fadeInUp} className="relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src={serviceImages.construction}
                  alt="General Construction"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <motion.div variants={fadeInUp}>
                <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {t.services.construction.title}
                </h3>
                <p className="text-lg mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {t.services.construction.description}
                </p>
                <ul className="space-y-3 mb-6">
                  {t.services.construction.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Building className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-[#013853]/70 italic" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {t.services.construction.note}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Service 3: Concrete */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={fadeInUp} className="order-2 md:order-1">
                <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {t.services.concrete.title}
                </h3>
                <p className="text-lg mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {t.services.concrete.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {t.services.concrete.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#013853] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-[#013853]/5 rounded-lg p-4">
                  {t.services.concrete.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 mb-2 last:mb-0">
                      <Check className="w-5 h-5 text-[#013853] flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold" style={{ fontFamily: 'Open Sans, sans-serif' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="order-1 md:order-2 relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src={serviceImages.concrete}
                  alt="Concrete Solutions"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Service 4: Excavation */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={fadeInUp} className="relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src={serviceImages.excavation}
                  alt="Excavation Services"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <motion.div variants={fadeInUp}>
                <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {t.services.excavation.title}
                </h3>
                <p className="text-lg mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {t.services.excavation.description}
                </p>
                <p className="font-semibold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {t.services.excavation.fleet}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {t.services.excavation.fleetItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <Truck className="w-4 h-4 mt-1 flex-shrink-0" />
                      <span className="text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-semibold mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {t.services.excavation.services}
                </p>
                <ul className="space-y-2">
                  {t.services.excavation.serviceItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-[#013853] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>

          {/* Service 5: Topography */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={fadeInUp} className="order-2 md:order-1">
                <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {t.services.topography.title}
                </h3>
                <p className="text-lg mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {t.services.topography.description}
                </p>
                <ul className="space-y-3 mb-6">
                  {t.services.topography.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-[#013853]/5 rounded-lg p-4">
                  {t.services.topography.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2 mb-2 last:mb-0">
                      <Check className="w-5 h-5 text-[#013853] flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold" style={{ fontFamily: 'Open Sans, sans-serif' }}>{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="order-1 md:order-2 relative h-96 rounded-2xl overflow-hidden">
                <Image
                  src={serviceImages.topography}
                  alt="Topography Services"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {t.industries.title}
          </motion.h2>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {t.industries.list.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#eeeeee]/5 border border-[#eeeeee]/10 rounded-xl p-6 hover:bg-[#eeeeee]/10 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <Building className="w-6 h-6 text-[#eeeeee] flex-shrink-0 mt-1" />
                  <p className="text-[#eeeeee]/90 text-lg" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    {item}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

     <ProjectsPortfolio/>

      {/* Quality & Service Areas */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Quality */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2
                variants={fadeInUp}
                className="text-3xl font-bold mb-6"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {t.quality.title}
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-lg mb-6 text-[#eeeeee]/90"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                {t.quality.description}
              </motion.p>
              <motion.div variants={fadeInUp} className="space-y-3 mb-6">
                {t.quality.items.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-[#eeeeee] flex-shrink-0 mt-0.5" />
                    <span className="text-[#eeeeee]/90" style={{ fontFamily: 'Open Sans, sans-serif' }}>{item}</span>
                  </div>
                ))}
              </motion.div>
              <motion.p
                variants={fadeInUp}
                className="text-lg font-semibold text-[#eeeeee]"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {t.quality.tagline}
              </motion.p>
            </motion.div>

            {/* Service Areas */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2
                variants={fadeInUp}
                className="text-3xl font-bold mb-6"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {t.serviceAreas.title}
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-lg mb-6 text-[#eeeeee]/90"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                {t.serviceAreas.description}
              </motion.p>
              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
                {t.serviceAreas.areas.map((area, index) => (
                  <div key={index} className="flex items-start gap-2 bg-[#eeeeee]/5 border border-[#eeeeee]/10 rounded-lg p-4">
                    <MapPin className="w-5 h-5 text-[#eeeeee] flex-shrink-0 mt-0.5" />
                    <span className="text-[#eeeeee]/90" style={{ fontFamily: 'Open Sans, sans-serif' }}>{area}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact"
        className="py-24 px-6 bg-[#eeeeee] text-[#013853]"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-12 text-center" 
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {t.contact.title}
          </motion.h2>
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-12"
          >
            <motion.div variants={fadeInUp} className="space-y-6">
              <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {t.contact.subtitle}
              </h3>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">{t.contact.phone}</p>
                  <a href="tel:+50762483799" className="text-lg hover:underline">
                    +507 6248 3799
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">{t.contact.email}</p>
                  <a href="mailto:info@wolffconstructiongrop.com" className="text-lg hover:underline break-all">
                    info@wolffconstructiongrop.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold mb-1">{t.contact.location}</p>
                  <p className="text-lg">Isla Colón, Bocas del Toro, Panama</p>
                  <p className="text-sm text-[#013853]/70 mt-1">RUC: 155750920-2-2026 DV92</p>
                </div>
              </div>
              <motion.a
                href="https://wa.me/50762483799"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block mt-6 bg-[#013853] text-[#eeeeee] px-8 py-4 rounded-full font-semibold hover:bg-[#013853]/90 transition-colors duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                {t.contact.whatsapp}
              </motion.a>
            </motion.div>
            <motion.div variants={fadeInUp} className="h-96 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31484.423719392054!2d-82.26!3d9.34!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa61403c43ea0c7%3A0x4117034c2082b5e0!2sBocas%20del%20Toro%2C%20Panama!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#eeeeee]/10">
        <div className="max-w-7xl mx-auto text-center text-[#eeeeee]/60 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
          <p>{t.footer.copyright}</p>
        </div>
      </footer>

      <Whatsapp />
    </div>
  );
}