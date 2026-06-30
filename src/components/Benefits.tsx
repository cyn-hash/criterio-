import { motion } from 'motion/react';
import { Sparkles, BarChart3, Users, Landmark } from 'lucide-react';

export default function Benefits() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="beneficios" className="relative py-24 bg-black px-6 border-t border-white/5 overflow-hidden">
      {/* Visual glowing aura behind cards */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-fluor/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-fluor/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-16 space-y-4">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <span className="w-1.5 h-1.5 bg-fluor" />
            <span className="font-mono text-xs tracking-widest text-fluor uppercase">// BENEFICIOS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
            Sinergia perfecta en la noche
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Card 1 - Promoters */}
          <motion.div
            variants={cardVariants}
            className="relative overflow-hidden border border-white/10 hover:border-fluor/50 rounded-xl bg-dark-gray/60 p-8 md:p-12 transition-all duration-300 group flex flex-col justify-between min-h-[420px]"
          >
            {/* Ambient Background Image with dark blur overlay */}
            <div className="absolute inset-0 w-full h-full opacity-10 group-hover:opacity-15 transition-opacity duration-300 pointer-events-none select-none">
              <img
                src="https://picsum.photos/seed/promoter-crowd/800/600?blur=8"
                alt="Crowd background"
                className="w-full h-full object-cover filter grayscale contrast-120 scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black" />
            </div>

            <div className="relative z-10 space-y-6">
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-widest text-fluor uppercase">
                  [ PROMOTORAS Y GIRAS ]
                </span>
                <Users className="text-fluor/60 group-hover:text-fluor transition-colors" size={24} />
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-tight group-hover:text-fluor transition-colors">
                Para promotoras y giras
              </h3>

              {/* Description */}
              <p className="font-sans text-sm sm:text-base text-white/70 leading-relaxed font-light">
                Una propuesta de valor añadido para el público sin coste ni carga operativa extra. Nosotros nos encargamos de cerrar la sala, coordinar la logística y gestionar toda la noche, mientras vosotros os centráis en el concierto. Refuerza la experiencia del fan y genera contenido y conversación alrededor de la gira.
              </p>
            </div>

            {/* List of features */}
            <div className="relative z-10 pt-6 border-t border-white/5 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 text-[11px] font-mono text-white/40">
                <span className="w-1.5 h-1.5 rounded-full bg-fluor" />
                <span>0 OPERACIÓN</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] font-mono text-white/40">
                <span className="w-1.5 h-1.5 rounded-full bg-fluor" />
                <span>+ EXPERIENCIA FAN</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] font-mono text-white/40">
                <span className="w-1.5 h-1.5 rounded-full bg-fluor" />
                <span>100% EXCLUSIVO</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2 - Venues */}
          <motion.div
            variants={cardVariants}
            className="relative overflow-hidden border border-white/10 hover:border-fluor/50 rounded-xl bg-dark-gray/60 p-8 md:p-12 transition-all duration-300 group flex flex-col justify-between min-h-[420px]"
          >
            {/* Ambient Background Image with dark blur overlay */}
            <div className="absolute inset-0 w-full h-full opacity-10 group-hover:opacity-15 transition-opacity duration-300 pointer-events-none select-none">
              <img
                src="https://picsum.photos/seed/club-neon/800/600?blur=8"
                alt="Club lighting background"
                className="w-full h-full object-cover filter grayscale contrast-120 scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black" />
            </div>

            <div className="relative z-10 space-y-6">
              {/* Header Badge */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-widest text-fluor uppercase">
                  [ SALAS Y DISCOTECAS ]
                </span>
                <Landmark className="text-fluor/60 group-hover:text-fluor transition-colors" size={24} />
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-tight group-hover:text-fluor transition-colors">
                Para salas y discotecas
              </h3>

              {/* Description */}
              <p className="font-sans text-sm sm:text-base text-white/70 leading-relaxed font-light">
                Acceso directo a un público que ya está en modo fiesta y dispuesto a seguir la noche. Conexión inmediata con el público de la gira sin necesidad de hacer marketing propio para ese evento. Garantía de afluencia y visibilidad asociada al nombre del artista, con toda la gestión de coordinación con la promotora ya resuelta por nuestra parte.
              </p>
            </div>

            {/* List of features */}
            <div className="relative z-10 pt-6 border-t border-white/5 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 text-[11px] font-mono text-white/40">
                <span className="w-1.5 h-1.5 rounded-full bg-fluor" />
                <span>+ AFLUENCIA</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] font-mono text-white/40">
                <span className="w-1.5 h-1.5 rounded-full bg-fluor" />
                <span>CONEXIÓN DIRECTA</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] font-mono text-white/40">
                <span className="w-1.5 h-1.5 rounded-full bg-fluor" />
                <span>FÁCIL GESTIÓN</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
