import { ComponentType } from 'react';
import { motion } from 'motion/react';
import { servicesData } from '../data';
import { Building2, Shuffle, Sliders, Megaphone } from 'lucide-react';

const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Building2: Building2,
  Shuffle: Shuffle,
  Sliders: Sliders,
  Megaphone: Megaphone,
};

export default function WhatWeOffer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="servicios" className="relative py-24 bg-black px-6 border-t border-white/5 overflow-hidden">
      {/* Absolute ambient glows */}
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-fluor/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-16 space-y-4">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <span className="w-1.5 h-1.5 bg-fluor" />
            <span className="font-mono text-xs tracking-widest text-fluor uppercase">// SERVICIOS CLAVE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
            QUÉ OFRECEMOS
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Building2;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="relative bg-dark-gray/30 border border-white/5 p-8 rounded-lg transition-all duration-300 hover:border-fluor/40 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(251,255,30,0.08)] group"
              >
                {/* Tech card header decoration */}
                <div className="absolute top-3 right-3 font-mono text-[9px] text-white/20 group-hover:text-fluor/60 transition-colors">
                  0{index + 1} // SYS_SVC
                </div>

                <div className="space-y-6">
                  {/* Icon Container with glowing background */}
                  <div className="w-12 h-12 flex items-center justify-center rounded bg-white/5 border border-white/10 group-hover:bg-fluor/10 group-hover:border-fluor/30 transition-all duration-300">
                    <IconComponent className="text-white group-hover:text-fluor transition-colors" size={20} />
                  </div>

                  {/* Title */}
                  <h3 className="font-sans font-bold text-lg text-white group-hover:text-fluor transition-all duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm text-white/60 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Bottom decorative bar that lights up on hover */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-fluor group-hover:w-full transition-all duration-500 rounded-b-lg" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
