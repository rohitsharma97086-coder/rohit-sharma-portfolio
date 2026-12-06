import { motion, AnimatePresence } from 'framer-motion'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}

export default function Education() {
  return (
    <section className="py-24" id="education">
      <AnimatePresence>
        <motion.div
          className="max-w-4xl mx-auto text-center animate-fade-in"
          initial="hidden"
          animate="show"
          transition={fadeIn}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-blue mb-8">
            Education
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10">
            I'm currently pursuing my Bachelor of Pharmacy degree at JBIT College of Pharmacy, Dehradun (2023–2027).
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm0-11a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                  <path d="m12 16l2 2 4-4"/>
                </svg>
              </div>
              <div>
                <div className="text-lg font-bold text-white mb-1">Bachelor of Pharmacy</div>
                <div className="text-sm text-gray-400">JBIT College of Pharmacy (2023–2027)</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pursuing Bachelor of Pharmacy with a focus on pharmaceutical sciences, drug delivery systems, and pharmacology.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-card p-8"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent-violet/10 flex items-center justify-center text-accent-violet">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 12h8"/>
                  <path d="M12 8v8"/>
                </svg>
              </div>
              <div>
                <div className="text-lg font-bold text-white mb-1">Higher Secondary (Class XII)</div>
                <div className="text-sm text-gray-400">R.G.S Higher Secondary School (2020–2022)</div>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    </section>
  )
}