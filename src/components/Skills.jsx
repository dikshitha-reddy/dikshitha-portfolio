import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const categories = [
    {
      title: 'Languages',
      skills: ['C', 'Java', 'Python', 'C++', 'HTML', 'CSS', 'JavaScript', 'Dart'],
      color: 'from-blue-500 to-cyan-400'
    },
    {
      title: 'Frameworks & Libs',
      skills: ['React', 'Flutter', 'Node.js', 'Tailwind CSS'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Databases & Cloud',
      skills: ['MySQL', 'Firebase', 'Cloud Computing'],
      color: 'from-green-400 to-emerald-600'
    },
    {
      title: 'Core & Domains',
      skills: ['DBMS', 'OOPs', 'DAA', 'Computer Networks', 'AI/ML', 'Blockchain'],
      color: 'from-orange-400 to-red-500'
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative z-10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Tech <span className="text-gradient">Arsenal</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6"
          ></motion.div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies I work with to build exceptional digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-300`}>
                  <div className="w-6 h-6 bg-white/20 rounded-full blur-[2px]"></div>
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIndex) => (
                  <span 
                    key={sIndex} 
                    className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/30 hover:text-white transition-all cursor-default"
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
  );
};

export default Skills;
