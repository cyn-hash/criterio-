import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // offset for fixed header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 border-b border-white/10 py-4 shadow-lg shadow-black/50' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo "CRITERIO." */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-2 group focus:outline-none"
          aria-label="Criterio Inicio"
        >
          {/* Logo Mark: "C" with yellow square in the middle */}
          <div className="relative w-8 h-8 flex items-center justify-center border-2 border-white rounded-full transition-colors group-hover:border-fluor">
            <span className="font-display text-white text-sm font-bold ml-[1px] transition-colors group-hover:text-fluor">C</span>
            <div className="absolute w-2.5 h-2.5 bg-fluor rounded-sm" />
          </div>
          <span className="font-display text-xl tracking-wider text-white">
            CRITERIO
            <span className="text-fluor font-display inline-block animate-pulse">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {[
            { name: 'Próxima Gira', id: 'proximas-fiestas' },
            { name: 'Qué Hacemos', id: 'que-hacemos' },
            { name: 'Beneficios', id: 'beneficios' },
            { name: 'Qué Ofrecemos', id: 'servicios' },
            { name: 'Cómo Funciona', id: 'como-funciona' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="font-mono text-xs tracking-widest text-white/70 hover:text-fluor transition-colors uppercase cursor-pointer py-2 focus:outline-none"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection('contacto')}
            className="relative px-6 py-2.5 bg-fluor text-black font-semibold text-xs tracking-widest uppercase font-mono overflow-hidden group transition-all duration-300 active:scale-95 focus:outline-none focus:ring-2 focus:ring-fluor"
          >
            {/* Hover flash element */}
            <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            <span className="relative z-10">Solicita información</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white hover:text-fluor transition-colors focus:outline-none"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-black/95 border-b border-white/10 w-full absolute top-full left-0 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {[
                { name: 'Próxima Gira', id: 'proximas-fiestas' },
                { name: 'Qué Hacemos', id: 'que-hacemos' },
                { name: 'Beneficios', id: 'beneficios' },
                { name: 'Qué Ofrecemos', id: 'servicios' },
                { name: 'Cómo Funciona', id: 'como-funciona' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="font-mono text-sm tracking-widest text-left text-white/80 hover:text-fluor transition-colors uppercase py-2 border-b border-white/5 last:border-0 focus:outline-none"
                >
                  {item.name}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contacto')}
                className="w-full text-center py-3 bg-fluor text-black font-bold text-xs tracking-widest uppercase font-mono transition-transform active:scale-95 focus:outline-none"
              >
                Solicita información
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
