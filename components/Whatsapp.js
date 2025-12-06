'use client'

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const Whatsapp = () => {
  const phoneNumber = '+50762483799';
  const message = 'Hello! I would like to get more information about your construction services.';
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
      initial={{ x: 100, opacity: 0 }}
      animate={{ 
        x: 0, 
        opacity: 1,
        y: [0, -5, 0]
      }}
      transition={{
        duration: 0.8,
        delay: 1.5,
        type: "spring",
        stiffness: 200,
        damping: 12,
        y: {
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }
      }}
      whileHover={{ 
        x: -4,
        transition: { duration: 0.2 }
      }}
    >
      {/* Text label that appears on hover */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-lg"
      >
        Chat with us
      </motion.div>

      {/* Main button with pulsing effect */}
      <motion.div
        className="relative bg-green-500 text-white p-2 md:p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Pulsing ring */}
        <motion.div
          className="absolute inset-0 border-2 border-green-400 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 0, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
          }}
        />
        
        {/* WhatsApp icon using Next.js Image */}
        <div className="relative z-10 w-10 h-10">
          <Image
            src="/whatsapp.png"
            alt="WhatsApp"
            width={24}
            height={24}
            className="w-full h-full"
          />
        </div>
      </motion.div>
    </motion.a>
  );
};

export default Whatsapp;