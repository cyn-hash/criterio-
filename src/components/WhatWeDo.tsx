import { motion } from 'motion/react';

export default function WhatWeDo() {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="que-hacemos" className="relative py-24 bg-black overflow-hidden px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-fluor" />
              <span className="font-mono text-xs tracking-widest text-fluor uppercase">
                // QUÉ HACEMOS
              </span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.1]">
              Especialistas en after parties de giras nacionales
            </h2>

            <div className="w-20 h-1 bg-fluor" />

            <div className="space-y-4 text-white/70 font-sans text-sm sm:text-base leading-relaxed">
              <p>
                Cuando termina el concierto, la noche no acaba. En Criterio nos encargamos de organizar la fiesta posterior a los conciertos de las giras más importantes del país, conectando a artistas y promotoras con las mejores salas de cada ciudad.
              </p>
              <p className="font-light">
                Trabajamos directamente con productoras y bookings para ofrecer una experiencia de after party profesional, coordinada de principio a fin, que prolonga la noche del concierto y multiplica el impacto del evento. Conseguimos que tanto el público como el equipo de la gira disfruten de un cierre impecable en locales que cumplen con el máximo nivel de exigencia.
              </p>
            </div>
          </div>

          {/* Right Image Container - Styled in Duotone style */}
          <div className="lg:col-span-6 relative group">
            {/* Ambient neon backdrop glow */}
            <div className="absolute -inset-1 bg-fluor/20 rounded-lg blur-2xl group-hover:bg-fluor/35 transition-all duration-500 pointer-events-none" />

            {/* Main image card frame */}
            <div className="relative border border-white/10 bg-black overflow-hidden rounded-lg aspect-[4/3]">
              {/* Outer yellow/black duotone overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
              <div className="absolute inset-0 bg-fluor/10 mix-blend-color z-10 pointer-events-none" />
              
              <img
                src="/src/assets/images/nightclub_venue_1782814725713.jpg"
                alt="Instalaciones de discoteca y club nocturno premium"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-110"
                referrerPolicy="no-referrer"
              />
              
              {/* Technical label overlay */}
              <div className="absolute bottom-4 right-4 z-20 font-mono text-[9px] text-fluor/80 bg-black/80 px-3 py-1 border border-fluor/30 rounded uppercase">
                LOC_REF: MAD_CLUB_01
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
