import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Terminal, Zap, Dumbbell, Coffee } from 'lucide-react';

export default function Hero() {
  return (
    <section id="about" className="py-10 md:py-20 px-4 md:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column - Intro */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block bg-comic-magenta px-4 py-1 comic-border -rotate-2 mb-6 self-start"
          >
            <span className="font-comic text-white text-lg md:text-xl tracking-widest uppercase">Lv. 99 Frontend Dev</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-comic text-5xl sm:text-7xl md:text-9xl leading-[0.8] mb-8"
          >
            AZKA <span className="text-comic-cyan">ANDYA</span> <span className="block text-comic-black">SAFIRA</span>
          </motion.h1>
          
          <div className="relative mb-8 md:mb-12">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="speech-bubble mb-6 md:mb-8 w-full max-w-lg"
            >
              <p className="font-marker text-xl md:text-2xl leading-tight">
                "Kerja cerdas, badan sehat, dompet aman, hati tenang." ❤️
              </p>
            </motion.div>
            
            <p className="font-mono text-lg md:text-xl max-w-xl leading-relaxed border-l-4 border-comic-black pl-6">
              A <span className="font-bold underline decoration-comic-yellow decoration-4">Frontend Engineer</span>, problem solver, gymrat, and realistic planner from <span className="font-bold italic">Bekasi</span>. 
              Bringing 4+ years of sleek interfaces and "Deploy & Pray" energy to the table.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3 md:gap-4">
            {[
              { icon: Terminal, color: 'text-comic-cyan', label: 'Code Specialist' },
              { icon: Dumbbell, color: 'text-comic-magenta', label: 'Gym Addict' },
              { icon: Coffee, color: 'text-comic-yellow', label: 'Caffeine Powered' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-2 md:p-3 comic-border flex items-center gap-2 md:gap-3 flex-1 min-w-[140px] justify-center sm:justify-start">
                <item.icon className={cn("w-5 h-5", item.color)} />
                <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-tight">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right Column - Character Style Panel */}
        <div className="lg:col-span-5 relative order-1 lg:order-2">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="comic-panel bg-comic-yellow h-full min-h-[350px] md:min-h-[500px] flex flex-col items-center justify-center p-6 md:p-8"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-comic-black) 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
            
            <div className="bg-white w-full aspect-square comic-border relative flex items-center justify-center overflow-hidden mb-8">
               <div className="absolute inset-0 bg-comic-paper"></div>
               {/* Visual representation of the character using CSS and Icons */}
               <div className="relative z-10 flex flex-col items-center">
                 <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="w-32 h-32 md:w-48 md:h-48 bg-white border-4 border-comic-black rounded-full flex items-center justify-center shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
                 >
                   <span className="font-comic text-7xl md:text-9xl">シ</span>
                 </motion.div>
                 <div className="mt-6 md:mt-8 text-center">
                   <p className="font-comic text-2xl md:text-3xl mb-1 italic">"BEKASYUUUN"</p>
                   <p className="font-mono text-[10px] md:text-xs font-bold uppercase">Mantra: Gas Terus!</p>
                 </div>
               </div>
               
               {/* Background comic speed lines effect */}
               <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                 {[...Array(12)].map((_, i) => (
                   <div 
                     key={i} 
                     className="absolute bg-comic-black w-[200%] h-1" 
                     style={{ 
                       top: '50%', 
                       left: '50%', 
                       transform: `translate(-50%, -50%) rotate(${i * 30}deg)` 
                     }} 
                   />
                 ))}
               </div>
            </div>
            
            <div className="w-full space-y-4">
              <div className="bg-white p-4 comic-border">
                <h3 className="font-comic text-xl mb-2 flex items-center gap-2">
                  <Zap className="w-5 h-5 fill-comic-yellow" /> TRAITS
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Straightforward', 'Detail Oriented', 'Practical', 'Disciplined', 'Bekasi Banget'].map(trait => (
                    <span key={trait} className="px-2 py-1 bg-comic-paper border border-comic-black text-[10px] uppercase font-bold tracking-tighter">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
