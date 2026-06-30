import { Mail, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 py-16 px-6 text-white/50 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Brand name */}
        <div className="flex items-center space-x-2">
          {/* Logo Mark */}
          <div className="relative w-6 h-6 flex items-center justify-center border border-white/50 rounded-full">
            <span className="font-display text-white text-[10px] font-bold ml-[0.5px]">C</span>
            <div className="absolute w-1.5 h-1.5 bg-fluor rounded-sm" />
          </div>
          <span className="font-display text-base tracking-wider text-white">
            CRITERIO
            <span className="text-fluor font-display inline-block animate-pulse">.</span>
          </span>
        </div>

        {/* Center: Contact info */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 font-mono text-xs">
          <a
            href="mailto:hola@criterio.es"
            className="flex items-center space-x-2 text-white/70 hover:text-fluor transition-colors"
          >
            <Mail size={14} className="text-fluor" />
            <span>hola@criterio.es</span>
          </a>
          <span className="hidden sm:inline text-white/10">|</span>
          <div className="flex items-center space-x-2">
            <Shield size={14} className="text-white/30" />
            <span>LOGÍSTICA OFICIAL DE GIRAS</span>
          </div>
        </div>

        {/* Right: Copyright & Year */}
        <div className="text-right font-mono text-[10px] tracking-wider uppercase text-white/30 space-y-1">
          <p>© {currentYear} CRITERIO. TODOS LOS DERECHOS RESERVADOS.</p>
          <p className="text-[8px] tracking-widest text-white/20">ESTUDIO DE LOGÍSTICA DE EVENTOS EN ESPAÑA</p>
        </div>
      </div>
    </footer>
  );
}
