import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Research and Development Intern",
      org: "Encrypta IN",
      date: "03/2026 – Current",
      desc: "Researched and implemented AI-based application prototypes focusing on automation and intelligent systems.",
      type: "work",
      icon: <Briefcase size={20} />
    },
    {
      title: "Technical Vice-President",
      org: "Android AU",
      date: "07/2025 – Current",
      desc: "Led Android development initiatives and mentored 70+ student developers in mobile application development using Flutter and Dart.",
      type: "work",
      icon: <Briefcase size={20} />
    },
    {
      title: "Technical Team Member",
      org: "Android AU",
      date: "08/2024 – 06/2025",
      desc: "Enhanced Android applications by implementing 10+ new features and resolving 20+ bugs, improving overall application stability and performance.",
      type: "work",
      icon: <Briefcase size={20} />
    },
    {
      title: "B.Tech Computer Science Engineering",
      org: "Anurag University",
      date: "10/2023 – Present",
      desc: "CGPA: 9.16. Focus on core CS concepts, AI, and Full-Stack Development.",
      type: "edu",
      icon: <GraduationCap size={20} />
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative z-10">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Experience & <span className="text-gradient">Journey</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`mb-12 relative pl-8 md:pl-0 md:flex ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline dot - Mobile only */}
              <div className="absolute w-6 h-6 rounded-full bg-background border-4 border-primary -left-[13px] top-1 md:hidden"></div>
              
              {/* Timeline dot - Desktop */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-background border-4 border-primary z-10 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </div>

              {/* Central Line - Desktop only */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -z-10 -translate-x-1/2"></div>

              {/* Content */}
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                <div className="glass-card hover:-translate-y-1 transition-transform duration-300">
                  <div className={`flex items-center gap-3 mb-2 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    <div className={`p-2 rounded-lg ${exp.type === 'work' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}>
                      {exp.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-400 flex items-center gap-1">
                      <Calendar size={14} />
                      {exp.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                  <h4 className="text-primary font-medium mb-3">{exp.org}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
