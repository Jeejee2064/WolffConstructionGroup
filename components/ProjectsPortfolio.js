'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { X, ChevronDown } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

// Projects data with local images from /public/bot/
export const projectsData = {
  completed: [
    {
      id: 1,
      title: 'Villa del Mar',
      location: 'Bocas del Toro',
      type: 'Residential',
      description: 'A stunning beachfront villa featuring modern tropical architecture with panoramic ocean views. This residential masterpiece combines luxury living with sustainable design principles.',
      features: ['Ocean View', 'Sustainable Materials', 'Infinity Pool', 'Smart Home'],
      images: [
        '/bot/bot1.JPG',
        '/bot/bot2.JPG',
        '/bot/bot3.JPG',
        '/bot/bot4.jpg',
        '/bot/bot5.JPG'
      ]
    },
    {
      id: 2,
      title: 'Ocean View Residence',
      location: 'Isla Colón',
      type: 'Luxury Home',
      description: 'Luxury hillside residence offering breathtaking views of the Caribbean Sea. Designed for entertaining with open-concept living spaces and premium finishes throughout.',
      features: ['Panoramic Views', 'Open Concept', 'Premium Finishes', 'Entertainment Deck'],
      images: [
        '/bot/bot1.JPG',
        '/bot/bot2.JPG',
        '/bot/bot3.JPG',
        '/bot/bot4.jpg',
        '/bot/bot5.JPG'
      ]
    },
    {
      id: 3,
      title: 'Tropical Paradise',
      location: 'Bocas del Toro',
      type: 'Beach House',
      description: 'Charming beach house designed for tropical living. Features large verandas, natural ventilation, and seamless indoor-outdoor flow perfect for island lifestyle.',
      features: ['Beach Access', 'Natural Ventilation', 'Outdoor Living', 'Tropical Garden'],
      images: [
        '/bot/bot1.JPG',
        '/bot/bot2.JPG',
        '/bot/bot3.JPG',
        '/bot/bot4.jpg',
        '/bot/bot5.JPG'
      ]
    }
  ],
  inProgress: [
    {
      id: 4,
      title: 'Sunset Heights',
      location: 'Bocas del Toro',
      completion: '65%',
      description: 'Modern residential complex featuring sustainable design and energy-efficient systems. Currently in advanced construction phase with expected completion in Q3 2024.',
      features: ['Sustainable Design', 'Energy Efficient', 'Community Spaces', 'Rooftop Garden'],
      images: [
        '/bot/bot1.JPG',
        '/bot/bot2.JPG',
        '/bot/bot3.JPG',
        '/bot/bot4.jpg',
        '/bot/bot5.JPG'
      ]
    },
    {
      id: 5,
      title: 'Coastal Retreat',
      location: 'Isla Colón',
      completion: '40%',
      description: 'Exclusive coastal retreat designed for privacy and luxury. Features private beach access, custom interiors, and premium amenities for the discerning homeowner.',
      features: ['Private Beach', 'Custom Interiors', 'Luxury Amenities', 'Privacy Focused'],
      images: [
        '/bot/bot1.JPG',
        '/bot/bot2.JPG',
        '/bot/bot3.JPG',
        '/bot/bot4.jpg',
        '/bot/bot5.JPG'
      ]
    }
  ],
  available: [
    {
      id: 6,
      title: 'Beachfront Plot A',
      location: 'Bocas del Toro',
      size: '500m²',
      description: 'Prime beachfront property with direct ocean access. Perfect for building your dream home with stunning sunrise views and gentle sea breezes.',
      features: ['Direct Beach Access', 'Sunrise Views', 'Ready to Build', 'Utilities Available'],
      images: [
        '/render/render1.png',
        '/render/render2.png',
        '/render/render3.png',
        '/render/render4.png',
        '/render/render5.png'
      ]
    },
    {
      id: 7,
      title: 'Mountain View Plot',
      location: 'Isla Colón',
      size: '750m²',
      description: 'Spacious hillside plot offering panoramic mountain and ocean views. Ideal for creating a private retreat with plenty of space for gardens and outdoor living.',
      features: ['Mountain Views', 'Spacious Layout', 'Privacy', 'Development Ready'],
      images: [
        '/render/render1.png',
        '/render/render2.png',
        '/render/render3.png',
        '/render/render4.png',
        '/render/render5.png'
      ]
    }
  ]
};





const ProjectModal = ({ project, isOpen, onClose, lang }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleImageClick = (index) => {
    setSelectedImage(index);
    setIsFullscreen(true);
  };

  const closeFullscreen = () => setIsFullscreen(false);

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <>
      {/* Main Modal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-[#013853] rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-white/5 hover:scrollbar-thumb-white/50"
          onClick={(e) => e.stopPropagation()}
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255, 255, 255, 0.3) rgba(255, 255, 255, 0.05)'
          }}
        >
          {/* Header with Image */}
          <div className="relative">
            <div className="relative h-64 md:h-80 rounded-t-2xl overflow-hidden">
              <Image
                src={project.images[0]}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#013853] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3
                  className="text-3xl md:text-4xl font-bold text-white mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {project.title}
                </h3>
                <span className="inline-block bg-white/90 text-[#013853] text-sm font-semibold px-3 py-1 rounded-full">
                  {project.location} • {project.type || project.size}
                </span>
              </div>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white text-2xl hover:text-white/70 transition-colors bg-black/50 rounded-full p-2"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Content - Side by side layout */}
          <div className="flex flex-col lg:flex-row">
            {/* Images Section */}
            <div className="lg:w-1/2 p-6">
              {/* Main Image */}
              <div className="mb-4">
                <div 
                  className="relative aspect-video rounded-xl overflow-hidden cursor-pointer bg-white/5"
                  onClick={() => handleImageClick(selectedImage)}
                >
                  <Image
                    src={project.images[selectedImage]}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-all duration-300" />
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-white/5 hover:scrollbar-thumb-white/50"
                style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: 'rgba(255, 255, 255, 0.3) rgba(255, 255, 255, 0.05)'
                }}
              >
                {project.images.map((image, index) => (
                  <div
                    key={index}
                    className={`relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-300 ${
                      selectedImage === index ? 'border-white' : 'border-transparent'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <Image
                      src={image}
                      alt={`${project.title} ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Content Section */}
            <div className="lg:w-1/2 p-6">
              {/* Description */}
              <div className="mb-6">
                <p className="text-white/80 leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {project.description}
                </p>
              </div>

              {/* Features */}
              {project.features && (
                <div className="mb-6">
                  <div className="grid grid-cols-1 gap-2">
                    {project.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3 text-white/80" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                        <div className="w-2 h-2 bg-white rounded-full flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Progress for in-progress projects */}
              {project.completion && (
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/80" style={{ fontFamily: 'Open Sans, sans-serif' }}>Construction Progress</span>
                    <span className="text-white font-semibold" style={{ fontFamily: 'Montserrat, sans-serif' }}>{project.completion}</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-white h-2 rounded-full transition-all duration-1000"
                      style={{ width: project.completion }}
                    />
                  </div>
                </div>
              )}

              {/* Additional Info for Available Projects */}
              {(project.size || project.type) && !project.completion && (
                <div className="bg-white/10 rounded-lg p-4 border border-white/10">
                  <h4 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Property Details
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {project.size && (
                      <div>
                        <span className="text-white/60" style={{ fontFamily: 'Open Sans, sans-serif' }}>Size: </span>
                        <span className="text-white" style={{ fontFamily: 'Open Sans, sans-serif' }}>{project.size}</span>
                      </div>
                    )}
                    {project.type && (
                      <div>
                        <span className="text-white/60" style={{ fontFamily: 'Open Sans, sans-serif' }}>Type: </span>
                        <span className="text-white" style={{ fontFamily: 'Open Sans, sans-serif' }}>{project.type}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Fullscreen Image Viewer */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
          >
            <button
              onClick={closeFullscreen}
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full z-10 hover:bg-black/70 transition-colors duration-300 text-white text-xl"
            >
              ✕
            </button>

            <button
              onClick={prevImage}
              className="absolute left-4 p-2 bg-black/50 rounded-full z-10 hover:bg-black/70 transition-colors duration-300 text-white text-2xl"
            >
              ‹
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 p-2 bg-black/50 rounded-full z-10 hover:bg-black/70 transition-colors duration-300 text-white text-2xl"
            >
              ›
            </button>

            <div className="relative w-full h-full flex items-center justify-center p-4">
              <Image
                src={project.images[selectedImage]}
                alt={project.title}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 rounded-full px-4 py-2 text-white text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              {selectedImage + 1} / {project.images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};




// Main Projects Portfolio Component
const ProjectsPortfolio = ({ lang, content }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const t = content?.[lang]?.projects || {
    title: 'Our Portfolio',
    completed: 'Completed Projects',
    inProgress: 'Projects in Progress',
    available: 'Available Projects',
    availableLabel: 'Available',
    viewDetails: 'View Details'
  };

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

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <>
      <section id="projects" className="py-24 px-6 relative z-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-5xl md:text-6xl font-bold mb-16 tracking-tight text-center text-[#013853]" 
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {t.title}
          </motion.h2>

          {/* Completed Projects */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20"
          >
            <motion.h3 
              variants={fadeInUp}
              className="text-3xl font-bold mb-8 text-[#013853]/80" 
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {t.completed}
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-8">
              {projectsData.completed.map((project) => (
                <motion.div
                  key={project.id}
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-lg bg-[#013853]/5 border border-[#013853]/10 cursor-pointer hover:bg-[#013853]/10 transition-all duration-300"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image 
                      src={project.images[0]} 
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-2xl font-bold mb-2 text-[#013853]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {project.title}
                    </h4>
                    <p className="text-[#013853]/70" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      {project.location} • {project.type}
                    </p>
                    <div className="mt-4 text-[#013853] text-sm font-semibold">
                      {t.viewDetails}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* In Progress */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20"
          >
            <motion.h3 
              variants={fadeInUp}
              className="text-3xl font-bold mb-8 text-[#013853]/80" 
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {t.inProgress}
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-8">
              {projectsData.inProgress.map((project) => (
                <motion.div
                  key={project.id}
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-lg bg-[#013853]/5 border border-[#013853]/10 cursor-pointer hover:bg-[#013853]/10 transition-all duration-300"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image 
                      src={project.images[0]} 
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-2xl font-bold text-[#013853]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {project.title}
                      </h4>
                      <span className="bg-[#013853] text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {project.completion}
                      </span>
                    </div>
                    <p className="text-[#013853]/70" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      {project.location}
                    </p>
                    <div className="mt-4 text-[#013853] text-sm font-semibold">
                      {t.viewDetails}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Available Projects */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h3 
              variants={fadeInUp}
              className="text-3xl font-bold mb-8 text-[#013853]/80" 
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {t.available}
            </motion.h3>
            <div className="grid md:grid-cols-2 gap-8">
              {projectsData.available.map((project) => (
                <motion.div
                  key={project.id}
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-lg bg-[#013853]/5 border border-[#013853]/10 cursor-pointer hover:bg-[#013853]/10 transition-all duration-300"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image 
                      src={project.images[0]} 
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-2xl font-bold text-[#013853]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {project.title}
                      </h4>
                      <span className="bg-green-500/20 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                        {t.availableLabel}
                      </span>
                    </div>
                    <p className="text-[#013853]/70" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      {project.location} • {project.size}
                    </p>
                    <div className="mt-4 text-[#013853] text-sm font-semibold">
                      {t.viewDetails}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
        lang={lang}
      />
    </>
  );
};

export default ProjectsPortfolio;