import React from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronRight, Mail, Code2, Terminal } from 'lucide-react';

import profileImg from '../assets/WhatsApp Image 2025-08-15 at 1.09.21 PM (1).jpeg';
import resumePdf from '../assets/Dikshitha_Resume_gen.pdf';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 px-6 md:px-12 relative overflow-hidden z-10">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/30 text-primary w-max">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-sm font-medium tracking-wide">Available for Work</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Hi, I'm <br />
            <span className="text-gradient">Dikshitha Reddy</span>
          </h1>

          <div className="h-12">
            <p className="text-2xl font-light text-gray-300">
              Building intelligent solutions with <span className="text-primary font-medium">Code</span> & <span className="text-secondary font-medium">Creativity</span>.
            </p>
          </div>

          <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
            I craft immersive digital experiences bridging AI, Mobile Development, and Web Technologies.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a href="#projects" className="group flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors">
              Explore My World
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={resumePdf} download="Dikshitha_Resume.pdf" className="flex items-center gap-2 px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-colors">
              <Download size={18} />
              Resume
            </a>
          </div>

          <div className="flex items-center gap-4 pt-6">
            <a href="https://github.com/dikshitha-reddy" target="_blank" rel="noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:border-primary/50 transition-all hover:glow" title="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/dikshitha-reddy-akkali-1a2240314/" target="_blank" rel="noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:border-primary/50 transition-all hover:glow" title="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://leetcode.com/u/Dikshitha_Reddy/" target="_blank" rel="noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:border-primary/50 transition-all hover:glow" title="LeetCode">
              <Code2 size={20} />
            </a>
            <a href="https://www.hackerrank.com/profile/23eg105f66" target="_blank" rel="noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:border-primary/50 transition-all hover:glow" title="HackerRank">
              <Terminal size={20} />
            </a>
            <a href="mailto:akkalidikshithareddy@gmail.com" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:border-primary/50 transition-all hover:glow" title="Email">
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center items-center"
        >
          {/* Holographic Image Container */}
          <div className="relative w-72 h-96 md:w-96 md:h-[500px] rounded-3xl overflow-hidden glass p-2 group shadow-2xl shadow-primary/20">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
            
            <img 
              src={profileImg} 
              alt="Dikshitha Reddy" 
              className="w-full h-full object-cover rounded-2xl filter saturate-110"
            />

            {/* Futuristic Accents */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-primary rounded-tl-2xl opacity-70"></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-secondary rounded-br-2xl opacity-70"></div>
            
            {/* Floating Tag */}
            <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-xl flex items-center justify-between z-20 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Status</p>
                <p className="text-white font-medium text-sm">AI & Full-Stack Developer</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
