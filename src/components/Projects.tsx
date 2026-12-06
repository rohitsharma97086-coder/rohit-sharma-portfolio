import { motion, AnimatePresence } from 'framer-motion'

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}

export default function Projects() {
  const projects = [
    {
      title: 'PharmAI Scholar',
      description: 'AI-powered pharmacy learning and research platform',
      image: '/images/project1.jpg',
      technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'AI'],
      links: {
        github: 'https://github.com/rohit-pharmai/pharmai-scholar',
        demo: 'https://pharmai-scholar.vercel.app',
      },
    },
    {
      title: 'Pharmaceutical Knowledge Platform',
      description: 'Digital pharmacy education concept',
      image: '/images/project2.jpg',
      technologies: ['React', 'TypeScript', 'Tailwind CSS'],
      links: {
        github: 'https://github.com/rohit-pharmai/pharma-knowledge',
        demo: 'https://pharma-knowledge.vercel.app',
      },
    },
    {
      title: 'Pharmacy Academic Projects',
      description: 'Academic and pharmaceutical science projects',
      image: '/images/project3.jpg',
      technologies: ['React', 'TypeScript', 'JavaScript'],
      links: {
        github: 'https://github.com/rohit-pharmai/pharmacy-academic',
        demo: 'https://pharmacy-academic.vercel.app',
      },
    },
  ]

  return (
    <section className="py-24" id="projects">
      <AnimatePresence>
        <motion.div
          className="max-w-4xl mx-auto text-center animate-fade-in"
          initial="hidden"
          animate="show"
          transition={fadeIn}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-blue mb-8">
            Projects
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10">
            I've developed several projects combining pharmacy knowledge with AI and software development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-card border-b border-white/10 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
            >
              <div className="relative h-64 sm:h-80 rounded-lg overflow-hidden bg-gray-800/30">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black via-black to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 bg-white/50 opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <h3 className="absolute inset-0 text-xl md:text-2xl font-bold text-accent-blue text-balance">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-400 text-sm mb-2">{project.description}</p>
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-2 py-1 text-xs font-medium text-white bg-accent-blue/20 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-4">
                  <motion.a
                    href={project.links.github}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="glass-button text-sm"
                  >
                    GitHub
                  </motion.a>
                  <motion.a
                    href={project.links.demo}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="outline-button text-sm"
                  >
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </section>
  )
}