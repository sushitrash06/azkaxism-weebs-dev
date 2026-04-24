import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-comic-paper/80 backdrop-blur-sm border-b-4 border-comic-black px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="font-comic text-3xl tracking-tighter"
        >
          BEKASYUUUN<span className="text-comic-magenta">!</span>
        </motion.div>
        
        <nav className="hidden md:flex items-center gap-8 font-mono text-sm font-bold uppercase tracking-widest">
          <a href="#about" className="hover:text-comic-magenta transition-colors">About</a>
          <a href="#skills" className="hover:text-comic-magenta transition-colors">Stats</a>
          <a href="#experience" className="hover:text-comic-magenta transition-colors">Quests</a>
          <a href="#projects" className="hover:text-comic-magenta transition-colors">Artifacts</a>
        </nav>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-comic-yellow comic-border px-4 py-2 font-mono text-xs font-bold uppercase tracking-tighter"
        >
          HIRE ME!
        </motion.button>
      </div>
    </header>
  );
}
