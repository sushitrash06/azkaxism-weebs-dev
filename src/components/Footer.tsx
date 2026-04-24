import { motion } from 'motion/react';
import { Mail, Linkedin, Instagram, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-comic-black text-white pt-20 pb-10 px-6 relative overflow-hidden">
      {/* Decorative oversized text background */}
      <div className="absolute -bottom-10 -right-10 font-comic text-[20rem] opacity-5 select-none pointer-events-none rotate-12">
        BEKASI
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          {/* Character Profile Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="comic-panel bg-white text-comic-black"
          >
            <h3 className="font-comic text-4xl mb-8 bg-comic-yellow inline-block px-4 -rotate-1 shadow-[4px_4px_0_0_#1A1A1A]">
              CHARACTER PROFILE
            </h3>
            
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs font-bold text-comic-black/40 uppercase mb-2">Life Motto</p>
                <p className="font-marker text-3xl text-comic-magenta">
                  "Kerja cerdas, badan sehat, dompet aman, hati tenang."
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="font-mono text-xs font-bold text-comic-black/40 uppercase mb-2">Likes</p>
                  <ul className="font-comic text-xl space-y-1">
                    <li>✨ CLEAN CODE</li>
                    <li>🏋️ PUSH DAY</li>
                    <li>🔥 SPICY MEMES</li>
                    <li>🍕 CHEAT MEALS</li>
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-xs font-bold text-comic-black/40 uppercase mb-2">Dislikes</p>
                  <ul className="font-comic text-xl space-y-1">
                    <li>🚫 SPAGHETTI CODE</li>
                    <li>🚫 SKIP LEG DAY</li>
                    <li>🚫 SLOW INTERNET</li>
                    <li>🚫 BEKASI TRAFFIC</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Contact Section */}
          <div className="flex flex-col justify-center">
            <h3 className="font-comic text-7xl md:text-9xl text-comic-magenta mb-8 tracking-tighter">
              LET'S <br/> COLLAB!
            </h3>
            
            <div className="space-y-6">
              <a href="mailto:azkaandyaaa@gmail.com" className="flex items-center gap-4 group">
                <div className="p-4 bg-comic-cyan comic-border group-hover:bg-white transition-colors">
                  <Mail className="w-6 h-6 text-comic-black" />
                </div>
                <span className="font-mono text-xl font-bold border-b-2 border-transparent group-hover:border-comic-cyan pb-1 transition-all">
                  azkaandyaaa@gmail.com
                </span>
              </a>
              
              <a href="https://linkedIn.com/azkaxism" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <div className="p-4 bg-comic-yellow comic-border group-hover:bg-white transition-colors">
                  <Linkedin className="w-6 h-6 text-comic-black" />
                </div>
                <span className="font-mono text-xl font-bold border-b-2 border-transparent group-hover:border-comic-yellow pb-1 transition-all">
                  linkedIn.com/azkaxism
                </span>
              </a>
              
              <div className="flex items-center gap-4 pt-10">
                <MapPin className="text-comic-magenta" />
                <span className="font-mono text-sm opacity-60">Bekasi, Jawa Barat, Indonesia 🇮🇩</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t-2 border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-mono text-xs opacity-40 uppercase tracking-widest">
            © 2026 BEKASYUUUN PORTOFOLIO • ALL RIGHTS RESERVED
          </p>
          <p className="flex items-center gap-2 font-mono text-xs opacity-40 uppercase ">
            MADE WITH <Heart className="w-3 h-3 text-comic-magenta fill-comic-magenta" /> & INDOMIE
          </p>
        </div>
      </div>
    </footer>
  );
}
