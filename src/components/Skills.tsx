import { motion } from 'framer-motion'

const skillCategories = [
{
title: 'Pharmaceutical',
skills: ['Pharmacology', 'Pharmaceutics', 'Pharmaceutical Chemistry', 'Pharmacognosy'],
},
{
title: 'Quality Assurance',
skills: ['GMP', 'GLP', 'SOP Documentation', 'Quality Control'],
},
{
title: 'Technical',
skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Python'],
},
{
title: 'Creative',
skills: ['Photography', 'Videography', 'Photo Editing', 'UI Design'],
},
]

export default function Skills() {
return (
<section className="py-24 px-6" id="skills">
<div className="max-w-6xl mx-auto">
<motion.div
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.6 }}
className="text-center mb-14"
>
<p className="text-accent-cyan font-medium mb-3">
WHAT I KNOW
</p>
<h2 className="text-4xl font-bold text-white">
My Skills
</h2>
<p className="text-gray-400 mt-4">
Skills and knowledge across pharmacy, technology and creativity.
</p>
</motion.div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
{skillCategories.map((category, index) => (
<motion.div
key={category.title}
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.5, delay: index * 0.1 }}
className="glass-card p-7 rounded-2xl"
>
<h3 className="text-xl font-semibold text-white mb-5">
{category.title}
</h3>

<div className="flex flex-wrap gap-3">
{category.skills.map((skill) => (
<span
key={skill}
className="px-4 py-2 rounded-full text-sm text-gray-300 bg-white/5 border border-white/10"
>
{skill}
</span>
))}
</div>
</motion.div>
))}
</div>
</div>
</section>
)
}