import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    company: 'PT Metrodata Electronics Tbk',
    role: 'Associate Application Developer (Frontend)',
    period: 'Nov 2024 – Present',
    desc: 'Leading frontend efforts for PT JASA MARGA projects. Slicing UI/UX with Next.js and collaborating with backend wizards.',
    color: 'bg-comic-cyan',
  },
  {
    company: 'Sapphire Skyscraper (Pte Ltd)',
    role: 'Frontend Developer',
    period: 'Aug 2023 - Nov 2024',
    desc: 'Managed "Pinjam win win" loan app. Led a team of 3-6 members. Optimized performance for Southeast Asian markets.',
    color: 'bg-comic-magenta',
  },
  {
    company: 'PT Barito Integra Teknologi',
    role: 'Frontend Developer',
    period: 'Feb 2022- Aug 2023',
    desc: 'Worked on multiple projects including Barito Revamp and WYZ System for Bank DKI. Mastering GraphQL and Next.js.',
    color: 'bg-comic-yellow',
  },
  {
    company: 'Dattabot',
    role: 'Frontend Engineer',
    period: 'Feb 2021- Feb 2022',
    desc: 'Big data visualization for Indonesian analytics. Slicing complex dashboards and register portals.',
    color: 'bg-comic-paper text-comic-black',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end gap-2 md:gap-6 mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-comic text-5xl sm:text-7xl md:text-9xl uppercase leading-[0.8]"
          >
            QUEST <span className="text-comic-magenta">LOG</span>
          </motion.h2>
          <div className="h-2 md:h-3 w-20 md:w-auto md:flex-1 bg-comic-black mb-1 md:mb-2" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, scale: 0.9, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={cn("comic-panel p-0 group overflow-hidden")}
            >
              <div className={cn("px-4 md:px-6 py-3 md:py-4 border-b-4 border-comic-black flex justify-between items-center", exp.color)}>
                 <span className="font-comic text-xl md:text-2xl tracking-tighter uppercase line-clamp-1">{exp.company}</span>
                 <Briefcase className="w-5 h-5 md:w-6 md:h-6 shrink-0 ml-2" />
              </div>
              <div className="p-4 md:p-6">
                <div className="flex items-center gap-2 mb-3 md:mb-4 text-[10px] md:text-xs font-bold font-mono tracking-widest text-comic-black/60 uppercase">
                  <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {exp.period}
                </div>
                <h3 className="font-comic text-2xl md:text-3xl mb-3 md:mb-4 group-hover:text-comic-magenta transition-colors line-clamp-2 md:line-clamp-none">{exp.role}</h3>
                <p className="font-mono text-xs md:text-sm leading-relaxed mb-4 md:mb-6 opacity-80">
                  {exp.desc}
                </p>
                <div className="flex justify-end italic font-marker opacity-40 md:opacity-50 text-sm md:text-base">
                  Status: Completed ✅
                </div>
              </div>
              
              {/* Comic decorative element */}
              <div className="absolute top-1/2 -right-12 font-comic text-7xl md:text-9xl opacity-10 -rotate-12 pointer-events-none select-none hidden sm:block">
                POW!
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
