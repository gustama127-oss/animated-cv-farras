import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedCV() {
  const NAME = 'Farras Arta Gustama';
  const BIO = 'Seorang mahasiswa yang tertarik pada pengembangan web modern, desain UI/UX, dan animasi interaktif.';
  
  return (
    <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-8">
      <motion.h1 
        className="text-4xl md:text-5xl font-extrabold text-center mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Halo, Saya {NAME}
      </motion.h1>
      
      <motion.p 
        className="text-lg md:text-xl text-center text-slate-300 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {BIO}
      </motion.p>
      
      <motion.a
        href="#"
        className="px-6 py-3 bg-amber-500 rounded-lg hover:bg-amber-600 transition font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        Lihat CV Saya
      </motion.a>
    </div>
  );
}
