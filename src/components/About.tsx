import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="py-24" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-accent-blue mb-8"
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto"
          >
            B.Pharm student at JBIT College of Pharmacy with industrial training exposure in oral liquid
            manufacturing at Biological E. Limited, Dehradun. I'm dedicated to bridging the gap between
            pharmaceutical sciences and artificial intelligence.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm0-11a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/><path d="m12 16 2 2 4-4"/></svg>
              </div>
              <div>
                <div className="text-lg font-bold text-white mb-1">B.Pharm Student</div>
                <div className="text-sm text-gray-400">Pharmacy Student</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pursuing Bachelor of Pharmacy at JBIT College of Pharmacy, Dehradun with a focus on
              pharmaceutical sciences, drug delivery systems, and pharmacology. Eager to apply technical
              skills in healthcare technology and artificial intelligence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass-card p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent-violet/10 flex items-center justify-center text-accent-violet">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div>
                <div className="text-lg font-bold text-white mb-1">AI Developer</div>
                <div className="text-sm text-gray-400">Healthcare Technology</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Exploring the intersection of pharmacy and artificial intelligence. Building tools that make
              pharmaceutical knowledge more accessible and actionable for students, researchers, and
              healthcare professionals.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}