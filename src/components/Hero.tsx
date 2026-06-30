import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Custom scroll hook for smooth parallax
  const { scrollY } = useScroll();
  
  // Map scroll scrollY values to translateY for background parallax
  const bgY = useTransform(scrollY, [0, 800], [0, 200]);
  const contentY = useTransform(scrollY, [0, 800], [0, -50]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  // Splitting text for a beautiful letter/word transition
  const titleText = "GESTIONAMOS LAS AFTER PARTIES OFICIALES DE LAS GRANDES GIRAS DE CONCIERTOS EN ESPAÑA";
  const words = titleText.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-24"
      id="top"
    >
      {/* Background Image Container with Parallax */}
      <motion.div
        className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
        style={{ y: bgY }}
      >
        {/* Yellow/Black Duotone overlay over background */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40 z-10" />
        <div className="absolute inset-0 bg-black/60 z-10 mix-blend-multiply" />
        {/* Flashing Strobe effect overlay */}
        <div className="absolute inset-0 bg-fluor/5 strobe-bg z-10 pointer-events-none mix-blend-color-dodge" />
        
        {/* Golden/Fluor radial ambient light glowing from behind */}
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-fluor/10 rounded-full blur-[150px] pointer-events-none" />
        
        <img
          src="/src/assets/images/afterparty_hero_1782814709064.jpg"
          alt="Concert Crowd Afterparty Atmosphere"
          className="w-full h-full object-cover filter grayscale contrast-125 brightness-75 scale-105"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Tech grid aesthetic overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] z-10 pointer-events-none opacity-40" 
        style={{ maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)' }}
      />

      {/* Hero Content */}
      <motion.div
        className="relative max-w-5xl mx-auto px-6 text-center z-20 flex flex-col items-center justify-center"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Tag / Brand Label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full"
        >
          <span className="w-2 h-2 rounded-full bg-fluor animate-ping" />
          <span className="font-mono text-[10px] tracking-widest text-fluor uppercase">
            CRITERIO AFTER PARTIES OFICIALES
          </span>
        </motion.div>

        {/* Big Bold Headline */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white leading-[1.05] max-w-5xl uppercase mb-8"
        >
          {words.map((word, index) => (
            <span key={index} className="inline-block mr-[0.25em] overflow-hidden py-1">
              <motion.span
                variants={wordVariants}
                className="inline-block origin-bottom-left"
              >
                {word === "AFTER" || word === "PARTIES" || word === "CRITERIO" ? (
                  <span className="text-fluor underline decoration-white/20 underline-offset-4">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="font-sans text-sm sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed mb-10 font-light"
        >
          Conectamos artistas, promotoras y salas para crear la experiencia perfecta después del show. Gestión integral, sin complicaciones, con resultados garantizados.
        </motion.p>

        {/* CTA Button Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onCtaClick}
            className="w-full sm:w-auto px-8 py-4 bg-fluor text-black font-bold font-mono text-xs tracking-widest uppercase transition-all duration-300 relative overflow-hidden group hover:shadow-[0_0_30px_rgba(251,255,30,0.4)] active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-fluor"
          >
            <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            Solicita información
          </button>
          
          <a
            href="#proximas-fiestas"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('proximas-fiestas')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white font-semibold font-mono text-xs tracking-widest uppercase hover:border-fluor hover:text-fluor transition-all duration-300 active:scale-95 text-center focus:outline-none focus:ring-1 focus:ring-fluor"
          >
            Ver próximas giras
          </a>
        </motion.div>
      </motion.div>

      {/* Tech corner accents */}
      <div className="absolute bottom-8 left-8 hidden lg:block font-mono text-[10px] text-white/30 space-y-1 z-20">
        <p>COORD // ESP_2026</p>
        <p>STAGE_CONTROL: ACTIVE</p>
      </div>
      <div className="absolute bottom-8 right-8 hidden lg:block font-mono text-[10px] text-white/30 space-y-1 text-right z-20">
        <p>SYS_STATUS: READY</p>
        <p>CURR_TIME: 2026_UTC</p>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center">
        <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase mb-2">SCROLL DOWN</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-full h-3 bg-fluor"
          />
        </div>
      </div>
    </section>
  );
}
