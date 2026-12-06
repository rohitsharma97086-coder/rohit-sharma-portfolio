import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Mail, Github, Linkedin, Instagram, Download } from 'lucide-react'
import Link from './Link'

export default function Header({ isMenuOpen, onToggleMenu, onPageLoaded }) {
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Training', href: '#training' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-dark-900/95 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          href="#home"
          className="flex items-center gap-2 text-2xl font-bold tracking-tighter transition-colors hover:text-accent-blue"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="text-accent-blue">R</span>Rohit Sharma
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white hover:text-accent-blue"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#resume"
            className="glass-button text-sm hidden sm:inline-block"
            onClick={() => setIsMenuOpen(false)}
          >
            <Download className="w-4 h-4 mr-2" /> Download Resume
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
          onClick={onToggleMenu}
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 mt-2 bg-dark-800/90 backdrop-blur-lg border-2 border-white/10 rounded-xl py-4 px-4 flex flex-col gap-3 md:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-300 hover:text-accent-blue transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#resume"
                className="glass-button text-sm py-3"
                onClick={() => setIsMenuOpen(false)}
              >
                <Download className="w-4 h-4 mr-2" /> Download Resume
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}