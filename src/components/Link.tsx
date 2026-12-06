import { motion } from 'framer-motion'

export default function Link({ children, href, className = '' }) {
  return (
    <motion.a
      href={href}
      className={`text-white transition-colors duration-300 ${className}`}
      style={{ textDecoration: 'none' }}
    >
      {children}
    </motion.a>
  )
}