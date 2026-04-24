import { motion } from 'motion/react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const skillData = [
  { subject: 'Frontend', A: 95, fullMark: 100 },
  { subject: 'Backend', A: 70, fullMark: 100 },
  { subject: 'Gymrat', A: 85, fullMark: 100 },
  { subject: 'Memes', A: 99, fullMark: 100 },
  { subject: 'Bekasi', A: 100, fullMark: 100 },
  { subject: 'Discipline', A: 90, fullMark: 100 },
];

const technicalSkills = [
  { category: 'Frontend', items: ['React.js', 'Next.js', 'React Native', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Zustand', 'React Query'] },
  { category: 'Backend & DB', items: ['Node.js', 'Express.js', 'GraphQL', 'MySQL', 'Oracle', 'SQL'] },
  { category: 'DevOps & Tools', items: ['AWS', 'Jenkins', 'Nginx', 'Git', 'Google Analytics'] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-comic-black text-white relative">
      {/* Decorative halftone pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-comic-paper) 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
          <div className="flex-1">
            <motion.h2 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="font-comic text-6xl md:text-8xl text-comic-yellow mb-4"
            >
              BASE STATS
            </motion.h2>
            <p className="font-mono text-xl text-comic-paper/70 max-w-lg mb-8">
              My ability distribution. Heavily specialized in Frontend development and surviving the Bekasi heat.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {technicalSkills.map((group, idx) => (
                <motion.div 
                  key={group.category}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/5 border-2 border-white/20 p-6 rounded-none backdrop-blur-md"
                >
                  <h4 className="font-comic text-2xl text-comic-magenta mb-4 uppercase">{group.category}</h4>
                  <ul className="space-y-2">
                    {group.items.map(skill => (
                      <li key={skill} className="font-mono text-xs text-white/60 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-comic-cyan rounded-full" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Stats Radar */}
          <div className="w-full md:w-[500px] aspect-square bg-white comic-border p-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                <PolarGrid stroke="#1A1A1A" strokeDasharray="3 3" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: '#1A1A1A', fontSize: 12, fontWeight: 'bold', fontFamily: 'Space Grotesk' }}
                />
                <Radar
                  name="Stats"
                  dataKey="A"
                  stroke="#FF006E"
                  fill="#FF006E"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="text-center mt-4 pt-4 border-t-2 border-comic-black">
              <span className="font-comic text-3xl text-comic-black">TOTAL PWR: 99.9</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
