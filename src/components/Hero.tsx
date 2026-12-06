import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface LinkProps {
children: ReactNode
href: string
className?: string
}

export default function Link({
children,
href,
className = '',
}: LinkProps) {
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