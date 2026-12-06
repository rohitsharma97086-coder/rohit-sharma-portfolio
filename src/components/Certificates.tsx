import { motion, AnimatePresence } from 'framer-motion'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}

export default function Certificates() {
  return (
    <section className="py-24" id="certificates">
      <AnimatePresence>
        <motion.div
          className="max-w-4xl mx-auto text-center animate-fade-in"
          initial="hidden"
          animate="show"
          transition={fadeIn}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-blue mb-8">
            Certificates & Achievements
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10">
            I've earned certifications recognizing my dedication to pharmaceutical sciences,
            healthcare technology, and artificial intelligence development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="glass-card p-6 flex flex-col items-center justify-center gap-4"
            >
              <div className="w-24 h-24 rounded-xl border-2 border-white/10 bg-dark-800 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
                  <rect x="2" y="2" width="20" height="20" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="22"/>
                  <line x1="2" y1="16" x2="22" y2="16"/>
                </svg>
              </div>
              <p className="text-gray-400 text-center text-sm">
                Certificate {i}<br/>
                <span className="text-xs text-accent-blue">Click to view certificate</span>
              </p>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </section>
  )
}