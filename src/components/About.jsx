import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, Brain, Rocket, Trophy, BookOpen, Award, X } from 'lucide-react';
import tataCertImg from '../assets/tata_imagination.png';
import flipkartCertImg from '../assets/flipkart_grid.jpeg';

const About = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const stats = [
    { label: 'CGPA', value: '9.16', desc: 'B.Tech CSE' },
    { label: 'Projects', value: '15+', desc: 'Completed' },
    { label: 'Hackathons', value: '5+', desc: 'Wins & Finals' },
    { label: 'Certifications', value: '10+', desc: 'Achieved' }
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 relative z-10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-semibold text-white mb-4 leading-tight">
                Bridging the gap between <span className="text-accent">Innovation</span> and <span className="text-primary">Execution</span>.
              </h3>
              <p className="text-gray-400 leading-relaxed text-lg mb-4">
                I am a passionate developer with a strong foundation in Data Structures, Algorithms, Full-Stack Development, and AI. Currently pursuing my B.Tech in Computer Science Engineering at Anurag University (Expected 2027).
              </p>
              <p className="text-gray-400 leading-relaxed text-lg">
                My expertise spans across mobile development using Flutter, building scalable web applications, and implementing intelligent AI solutions. I thrive in hackathons and love tackling complex problems with creative, performant code.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-card flex items-center gap-4 hover:border-primary/50 transition-colors">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Cpu size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200">Full-Stack Dev</h4>
                  <p className="text-xs text-gray-500">React, Node.js, Firebase</p>
                </div>
              </div>
              <div className="glass-card flex items-center gap-4 hover:border-secondary/50 transition-colors">
                <div className="p-3 rounded-lg bg-secondary/10 text-secondary">
                  <Brain size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200">AI / ML</h4>
                  <p className="text-xs text-gray-500">TensorFlow, PyTorch</p>
                </div>
              </div>
              <div className="glass-card flex items-center gap-4 hover:border-accent/50 transition-colors">
                <div className="p-3 rounded-lg bg-accent/10 text-accent">
                  <Code2 size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200">Mobile Apps</h4>
                  <p className="text-xs text-gray-500">Flutter, Dart</p>
                </div>
              </div>
              <div className="glass-card flex items-center gap-4 hover:border-purple-500/50 transition-colors">
                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
                  <Rocket size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-200">Blockchain</h4>
                  <p className="text-xs text-gray-500">Smart Contracts, Web3</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {stats.map((stat, index) => (
              <div key={index} className="glass-card relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex flex-col items-center text-center p-2">
                  <h4 className="text-4xl sm:text-5xl font-bold text-white mb-2">{stat.value}</h4>
                  <p className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-semibold tracking-wide mb-1">{stat.label}</p>
                  <p className="text-xs text-gray-400">{stat.desc}</p>
                </div>
              </div>
            ))}
            
            <div 
              onClick={() => setSelectedCert('flipkart')}
              className="col-span-2 glass-card flex items-center justify-between group overflow-hidden relative mt-2 cursor-pointer hover:border-primary/50 transition-colors"
            >
               <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="flex items-center justify-between w-full relative z-10">
                 <div className="flex items-center gap-4">
                   <div className="p-4 rounded-full bg-white/5 text-yellow-500 border border-white/10 group-hover:border-yellow-500/30 transition-colors">
                     <Trophy size={28} />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg text-white">National Semi-Finalist</h4>
                     <p className="text-sm text-gray-400">Flipkart Grid 7.0</p>
                   </div>
                 </div>
                 <span className="text-xs text-primary hover:text-white transition-colors underline decoration-dotted pr-2">
                   View Certificate
                 </span>
               </div>
            </div>

            <div 
              onClick={() => setSelectedCert('tata')}
              className="col-span-2 glass-card flex items-center justify-between group overflow-hidden relative mt-2 cursor-pointer hover:border-primary/50 transition-colors"
            >
               <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               <div className="flex items-center justify-between w-full relative z-10">
                 <div className="flex items-center gap-4">
                   <div className="p-4 rounded-full bg-white/5 text-accent border border-white/10 group-hover:border-accent/30 transition-colors">
                     <Award size={28} />
                   </div>
                   <div>
                     <h4 className="font-bold text-lg text-white">Idea Pitch Round Participant</h4>
                     <p className="text-sm text-gray-400">Tata Imagination Challenge 2025</p>
                   </div>
                 </div>
                 <span className="text-xs text-primary hover:text-white transition-colors underline decoration-dotted pr-2">
                   View Certificate
                 </span>
               </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-zinc-900 border border-white/10 rounded-2xl p-2 md:p-4 shadow-2xl cursor-default"
            >
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors z-10"
              >
                <X size={20} />
              </button>
              
              <img 
                src={selectedCert === 'flipkart' ? flipkartCertImg : tataCertImg} 
                alt={`${selectedCert === 'flipkart' ? 'Flipkart Grid' : 'Tata Imagination Challenge'} Certificate`} 
                className="w-full h-auto max-h-[75vh] object-contain rounded-lg shadow-inner mx-auto"
              />
              
              <div className="mt-4 text-center">
                <h4 className="text-xl font-bold text-white">
                  {selectedCert === 'flipkart' ? 'Flipkart Grid 7.0' : 'Tata Imagination Challenge 2025'}
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  {selectedCert === 'flipkart' 
                    ? 'National Semi-Finalist Certificate' 
                    : 'Certificate of Appreciation - #ImagineThat Idea Pitch'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default About;
