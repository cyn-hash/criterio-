import { motion } from 'motion/react';
import { citiesData } from '../data';
import { Calendar, MapPin, Radio, Sparkles } from 'lucide-react';

export default function NextParty() {
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="proximas-fiestas" className="relative py-24 bg-black px-6">
      {/* Visual background gradient accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-fluor/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative border border-fluor bg-black p-8 md:p-12 overflow-hidden"
        >
          {/* Decorative tech grid corner accent */}
          <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-fluor opacity-45 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-fluor opacity-45 pointer-events-none" />
          
          {/* Top header labels in control panel style */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-white/10 pb-6">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs tracking-widest text-fluor bg-fluor/10 px-3 py-1 rounded">
                LIVE LOGISTICS
              </span>
              <span className="font-mono text-xs text-white/40">// STATUS_BOARD</span>
            </div>
            <div className="flex items-center space-x-2 text-white/60 font-mono text-[11px]">
              <span className="w-2 h-2 rounded-full bg-fluor pulse-dot-ring animate-pulse" />
              <span>SALA LINKER ACTIVE</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info Panel */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs tracking-widest text-fluor block uppercase">
                // PRÓXIMA AFTER PARTY DESTACADA
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight uppercase">
                Romeo Santos & Prince Royce
                <span className="block text-fluor text-xl sm:text-2xl mt-2 font-mono">
                  — Mejor Tarde Que Nunca Tour
                </span>
              </h2>
              <p className="font-sans text-white/70 leading-relaxed text-sm">
                Gestionamos oficialmente las after parties de la gira europea de Romeo Santos y Prince Royce. Vive la fiesta después del show. Una producción coordinada de principio a fin, conectando con las mejores salas de referencia en España.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <div className="flex items-center space-x-3 text-white/50 bg-white/5 p-3 border border-white/5 rounded">
                  <Sparkles size={16} className="text-fluor flex-shrink-0" />
                  <span className="font-mono text-xs tracking-wider">ENTRADA EXCLUSIVA</span>
                </div>
                <div className="flex items-center space-x-3 text-white/50 bg-white/5 p-3 border border-white/5 rounded">
                  <Radio size={16} className="text-fluor flex-shrink-0" />
                  <span className="font-mono text-xs tracking-wider">AFLUENCIA GARANTIZADA</span>
                </div>
              </div>
            </div>

            {/* Right Cities Table ("Control Panel" design) */}
            <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-lg p-6 md:p-8 space-y-4">
              <div className="grid grid-cols-12 gap-2 text-white/40 font-mono text-[10px] tracking-widest uppercase pb-3 border-b border-white/10">
                <div className="col-span-5 md:col-span-4">CIUDAD / SEDE</div>
                <div className="col-span-4 md:col-span-4">FECHA CONCIERTO</div>
                <div className="col-span-3 md:col-span-4 text-right md:text-left">ESTADO LOGÍSTICO</div>
              </div>

              <div className="divide-y divide-white/5">
                {citiesData.map((city) => (
                  <motion.div
                    key={city.id}
                    variants={itemVariants}
                    className="grid grid-cols-12 gap-2 py-4 items-center group transition-colors hover:bg-white/[0.02] -mx-2 px-2"
                  >
                    {/* City Name */}
                    <div className="col-span-5 md:col-span-4 flex items-center space-x-2">
                      <MapPin size={14} className="text-white/30 group-hover:text-fluor transition-colors flex-shrink-0" />
                      <span className="font-sans font-semibold text-white group-hover:text-fluor transition-colors text-sm sm:text-base">
                        {city.name}
                      </span>
                    </div>

                    {/* Concert Date */}
                    <div className="col-span-4 md:col-span-4 flex items-center space-x-2 text-white/70">
                      <Calendar size={14} className="text-white/30 flex-shrink-0" />
                      <span className="font-mono text-xs">
                        {city.date}
                      </span>
                    </div>

                    {/* Status badge with animated pulsing circle */}
                    <div className="col-span-3 md:col-span-4 flex items-center justify-end md:justify-start space-x-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fluor opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-fluor"></span>
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs tracking-wider text-fluor uppercase font-bold">
                        {city.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Notice beneath table */}
              <div className="pt-4 border-t border-white/5 text-center md:text-left">
                <p className="font-mono text-[10px] text-white/40 uppercase">
                  * SE ESTÁN NEGOCIANDO MÁS CIUDADES PARA ESTA GIRA. ¿QUIERES PROPONER TU SALA O CIUDAD? CONTÁCTANOS ABAJO.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
