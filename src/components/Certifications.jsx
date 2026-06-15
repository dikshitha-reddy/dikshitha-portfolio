import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Code, Server, Database, BrainCircuit, MonitorSmartphone, Trophy, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      name: "Introduction to Android Mobile Application Development",
      issuer: "Meta",
      icon: <MonitorSmartphone size={24} />,
      color: "from-blue-600 to-indigo-800",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/9FO13WBJ80ZA",
      credentialId: "9FO13WBJ80ZA"
    },
    {
      name: "Android Development",
      issuer: "Prodigy InfoTech",
      icon: <MonitorSmartphone size={24} />,
      color: "from-green-400 to-emerald-600",
      credentialUrl: "https://prodigyinfotech.dev/verify?cin=PIT/JAN25/00370",
      credentialId: "PIT/JAN25/00370"
    },
    {
      name: "Networking Virtual Internship",
      issuer: "AICTE EduSkills",
      icon: <Server size={24} />,
      color: "from-blue-400 to-indigo-600",
      credentialId: "0d972ae42c7aa540935a1877625e6e17"
    },
    {
      name: "Network Associate Security",
      issuer: "Cisco",
      icon: <ShieldCheck size={24} />,
      color: "from-cyan-400 to-blue-600"
    },
    {
      name: "Python (Basic)",
      issuer: "HackerRank",
      icon: <Code size={24} />,
      color: "from-yellow-400 to-orange-500",
      credentialUrl: "https://www.hackerrank.com/certificates/iframe/932632118b0e",
      credentialId: "932632118BOE"
    },
    {
      name: "Qlik Data Literacy Certificate",
      issuer: "Qlik",
      icon: <Database size={24} />,
      color: "from-green-500 to-teal-500"
    },
    {
      name: "Getting started with Enterprise-grade AI",
      issuer: "IBM",
      icon: <BrainCircuit size={24} />,
      color: "from-blue-500 to-cyan-500",
      credentialUrl: "https://www.credly.com/go/Z4sp3Hrl",
      credentialId: "Z4sp3Hrl"
    },
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      icon: <MonitorSmartphone size={24} />,
      color: "from-purple-400 to-pink-600",
      credentialUrl: "https://freecodecamp.org/certification/dikshitha_reddy/responsive-web-design-v9",
      credentialId: "dikshitha_reddy-rwdv9"
    },
    {
      name: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard",
      icon: <BrainCircuit size={24} />,
      color: "from-indigo-400 to-purple-600"
    }
  ];

  return (
    <section id="certifications" className="py-24 px-6 md:px-12 relative z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Licenses & <span className="text-gradient">Certifications</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6"
          ></motion.div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional certifications and achievements that validate my technical expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card group relative overflow-hidden flex flex-col items-start p-6 hover:-translate-y-2 transition-transform duration-300 border-white/5 hover:border-white/20"
            >
              <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${cert.color} opacity-10 group-hover:opacity-20 rounded-full blur-2xl transition-opacity duration-500`}></div>
              
              <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} shadow-lg mb-4 text-white transform group-hover:scale-110 transition-transform duration-300`}>
                {cert.icon}
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">{cert.name}</h3>
              <p className="text-sm font-medium text-gray-400 mb-2">{cert.issuer}</p>
              
              {cert.credentialId && (
                <p className="text-xs text-gray-500 font-mono mb-4 truncate w-full" title={cert.credentialId}>
                  ID: {cert.credentialId}
                </p>
              )}
              
              {cert.credentialUrl && (
                <a 
                  href={cert.credentialUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="mt-auto flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-white transition-colors group/link"
                >
                  View Credential <ExternalLink size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
