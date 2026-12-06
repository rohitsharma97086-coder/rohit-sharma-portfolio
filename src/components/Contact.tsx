import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, Instagram } from 'lucide-react'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}

export default function Contact() {
  return (
    <section className="py-24" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            variants={fadeIn}
            initial="hidden"
            animate="show"
            custom={0}
            className="text-3xl md:text-4xl font-bold text-accent-blue mb-8"
          >
            Contact Me
          </motion.h2>
          <motion.p
            variants={fadeIn}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto"
          >
            Let's work together on the future of pharmacy and AI. I'd love to hear from you.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="show"
            custom={2}
            className="glass-card p-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white mb-1">Email</div>
                  <a href="mailto:rohitsharmal97086@gmail.com" className="text-gray-400 hover:text-accent-blue transition-colors">
                    rohitsharmal97086@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-violet/10 flex items-center justify-center text-accent-violet">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white mb-1">Phone</div>
                  <a href="tel:+919708690781" className="text-gray-400 hover:text-accent-blue transition-colors">
                    +91 9708690781
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white mb-1">LinkedIn</div>
                  <a href="https://linkedin.com/in/your-profile" className="text-gray-400 hover:text-accent-blue transition-colors">
                    linkedin.com/in/your-profile
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white mb-1">GitHub</div>
                  <a href="https://github.com/rohit-pharmai" className="text-gray-400 hover:text-accent-blue transition-colors">
                    github.com/rohit-pharmai
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="show"
            custom={3}
            className="glass-card p-8"
          >
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue transition-colors"
                />
              </div>
              <textarea
                rows={5}
                placeholder="Message"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue transition-colors"
              />
              <button type="submit" className="glass-button w-full">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}