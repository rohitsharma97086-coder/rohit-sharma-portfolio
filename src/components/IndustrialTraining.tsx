import { motion, AnimatePresence } from 'framer-motion'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}

export default function IndustrialTraining() {
  return (
    <section className="py-24" id="training">
      <AnimatePresence>
        <motion.div
          className="max-w-4xl mx-auto text-center animate-fade-in"
          initial="hidden"
          animate="show"
          transition={fadeIn}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-blue mb-8">
            Industrial Training
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10">
            I've completed pharmaceutical industrial training covering manufacturing processes, quality control,
            and operational procedures in the pharmacy industry.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-bold text-white mb-4">Biological E. Limited, Dehradun</h3>
            <p className="text-gray-400 mb-2">Industrial Trainee, Oral Liquid Manufacturing</p>
            <p className="text-gray-400 mb-2">
              <strong>Training Duration:</strong> 10 Jul 2026 – 10 Aug 2026
            </p>
            <p className="text-gray-400 mb-4">
              <strong>Learning Outcomes:</strong> Gained exposure to oral liquid manufacturing process,
              coordination between Production and QA teams, application of GMP and SOPs, and study of BMR/BPR.
            </p>
          </motion.div>
        </div>
      </AnimatePresence>
    </section>
  )
}