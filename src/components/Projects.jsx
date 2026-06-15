import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Healthcare Hub',
      desc: 'Web-based healthcare platform with AI consultations, diagnostic tools, and hospital appointment booking.',
      tech: ['React', 'AI', 'Node.js'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'SmartDrive App',
      desc: 'Real-time driver safety app using Google ML Kit for drowsiness detection, automated SMS alerts with live location, and a voice-enabled chatbot.',
      tech: ['Flutter', 'Dart', 'ML Kit', 'Firebase'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Vidhya Guide',
      desc: 'AI-powered web platform that analyzes profiles to generate role-based match percentages, personalized learning paths, and mock interview feedback.',
      tech: ['Python', 'AI/ML', 'React'],
      color: 'from-green-400 to-emerald-500'
    },
    {
      title: 'Multimodal AI System',
      desc: 'Engineered a multimodal AI system featuring Image-to-Text, Text-to-Image, Audio-to-Text, and chatbot capabilities.',
      tech: ['Python', 'TensorFlow', 'AI'],
      color: 'from-orange-400 to-red-500'
    },
    {
      title: 'Charity Donation System',
      desc: 'Blockchain-powered donation platform ensuring transparency and trust.',
      tech: ['Blockchain', 'Web3', 'Smart Contracts'],
      color: 'from-indigo-400 to-purple-600'
    },
    {
      title: 'SmartAgro App',
      desc: 'Comprehensive digital solution for farmers, integrating crop tracking, disease detection, and climate updates.',
      tech: ['Flutter', 'AI', 'Firebase'],
      color: 'from-yellow-400 to-orange-500'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-3"
            >
              Featured <span className="text-gradient">Projects</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 max-w-2xl"
            >
              Innovative solutions that make a real impact.
            </motion.p>
          </div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="https://github.com/dikshitha-reddy"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition-colors w-max text-sm font-medium"
          >
            View All Projects <ExternalLink size={16} />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card group relative overflow-hidden flex flex-col h-full"
            >
              {/* Animated Border Glow */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
              
              <div className="flex justify-between items-start mb-6">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                  <Sparkles size={18} className="text-white" />
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full bg-white/5 hover:bg-white/20 text-gray-300 hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  </button>
                  <button className="p-2 rounded-full bg-white/5 hover:bg-white/20 text-gray-300 hover:text-white transition-colors">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-grow">{project.desc}</p>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/10">
                {project.tech.map((tech, tIndex) => (
                  <span key={tIndex} className="text-xs font-medium text-gray-300">
                    {tech}{tIndex !== project.tech.length - 1 && <span className="mx-2 text-gray-600">•</span>}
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

export default Projects;
