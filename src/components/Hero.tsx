import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Terminal, Zap, Dumbbell, Coffee } from 'lucide-react';

export default function Hero() {
  return (
    <section id="about" className="py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Intro */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block bg-comic-magenta px-4 py-1 comic-border -rotate-2 mb-6"
          >
            <span className="font-comic text-white text-xl tracking-widest uppercase">Lv. 99 Frontend Dev</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-comic text-7xl md:text-9xl leading-[0.8] mb-8"
          >
            AZKA <span className="text-comic-cyan">ANDYA</span> <span className="block text-comic-black">SAFIRA</span>
          </motion.h1>
          
          <div className="relative mb-12">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="speech-bubble mb-8 max-w-lg"
            >
              <p className="font-marker text-2xl leading-tight">
                "Kerja cerdas, badan sehat, dompet aman, hati tenang." ❤️
              </p>
            </motion.div>
            
            <p className="font-mono text-xl max-w-xl leading-relaxed border-l-4 border-comic-black pl-6">
              A <span className="font-bold underline decoration-comic-yellow decoration-4">Frontend Engineer</span>, problem solver, gymrat, and realistic planner from <span className="font-bold italic">Bekasi</span>. 
              Bringing 4+ years of sleek interfaces and "Deploy & Pray" energy to the table.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <div className="bg-white p-3 comic-border flex items-center gap-3">
              <Terminal className="text-comic-cyan" />
              <span className="font-mono text-xs font-bold uppercase tracking-tight">Code Specialist</span>
            </div>
            <div className="bg-white p-3 comic-border flex items-center gap-3">
              <Dumbbell className="text-comic-magenta" />
              <span className="font-mono text-xs font-bold uppercase tracking-tight">Gym Addict</span>
            </div>
            <div className="bg-white p-3 comic-border flex items-center gap-3">
              <Coffee className="text-comic-yellow" />
              <span className="font-mono text-xs font-bold uppercase tracking-tight">Caffeine Powered</span>
            </div>
          </div>
        </div>
        
        {/* Right Column - Character Style Panel */}
        <div className="lg:col-span-5 relative">
          <motion.div 
            initial={{ opacity: 0, rotate: 5, x: 50 }}
            whileInView={{ opacity: 1, rotate: 2, x: 0 }}
            className="comic-panel bg-comic-yellow h-full min-h-[500px] flex flex-col items-center justify-center p-8"
          >
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-comic-black) 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
            
            <div className="bg-white w-full aspect-square comic-border relative flex items-center justify-center overflow-hidden mb-8">
               <div className="absolute inset-0 bg-comic-paper"></div>
               {/* Visual representation of the character using CSS and Icons */}
               <div className="relative z-10 flex flex-col items-center">
                 <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="w-48 h-48 bg-white border-4 border-comic-black rounded-full flex items-center justify-center shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
                 >
                   <span className="font-comic text-9xl">シ</span>
                 </motion.div>
                 <div className="mt-8 text-center">
                   <p className="font-comic text-3xl mb-1 italic">"BEKASYUUUN"</p>
                   <p className="font-mono text-xs font-bold uppercase">Mantra: Gas Terus!</p>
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
