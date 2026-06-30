import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { flowStepsData } from '../data';
import { MailCheck, CheckCircle2, Award } from 'lucide-react';

const iconMap = [MailCheck, CheckCircle2, Award];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Link scroll of the entire section to a visual line animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  // Map the scroll progress to scale value
  const scaleY = useTransform(scrollYProgress, [0.1, 0.8], [0, 1]);

  return (
    <section 
      ref={containerRef}
      id="como-funciona" 
      className="relative py-24 bg-black px-6 border-t border-white/5 overflow-hidden"
    >
      {/* Background visual detail */}
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-fluor/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center md:text-left mb-20 space-y-4">
          <div className="flex items-center justify-center md:justify-start space-x-2">
            <span className="w-1.5 h-1.5 bg-fluor" />
            <span className="font-mono text-xs tracking-widest text-fluor uppercase">// EL PROCESO</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
            CÓMO FUNCIONA
          </h2>
        </div>

        {/* Steps container (Vertical flow with central line on desktop, side line on mobile) */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main vertical connector background line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2" />
          
          {/* Animated connector line drawing on scroll */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-fluor -translate-x-1/2 z-10"
          />

          {/* Steps */}
          <div className="space-y-16 md:space-y-24 relative z-20">
            {flowStepsData.map((step, index) => {
              const isEven = index % 2 === 0;
              const StepIcon = iconMap[index];

              return (
                <div 
                  key={step.number} 
                  className={`flex flex-col md:flex-row items-start md:items-center relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central timeline marker dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-black border border-white/20 group-hover:border-fluor flex items-center justify-center -translate-x-1/2 z-30 transition-all duration-300">
                    <div className="w-3 h-3 bg-fluor rounded-sm" />
                  </div>

                  {/* Left or Right blank side for alignment */}
                  <div className="hidden md:block w-1/2" />

                  {/* Actual Step Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? 'md:pr-16' : 'md:pl-16'
                    }`}
                  >
                    <div className="bg-dark-gray/30 border border-white/5 hover:border-fluor/30 transition-all duration-300 p-8 rounded-lg group relative">
                      {/* Step Number Badge */}
                      <div className="absolute top-4 right-4 font-mono text-2xl font-bold text-white/5 group-hover:text-fluor/10 transition-colors">
                        {step.number}
                      </div>

                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 bg-fluor/10 border border-fluor/20 rounded">
                          <StepIcon className="text-fluor" size={18} />
                        </div>
                        <span className="font-mono text-xs tracking-wider text-fluor uppercase">
                          PASO {step.number}
                        </span>
                      </div>

                      <h3 className="font-sans font-bold text-xl text-white mb-3 group-hover:text-fluor transition-colors">
                        {step.title}
                      </h3>
                      
                      <p className="font-sans text-sm text-white/60 leading-relaxed font-light">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
