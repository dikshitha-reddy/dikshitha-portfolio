import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star } from 'lucide-react';
import techhackImg from '../assets/TechHack4.jpeg';
import agentxImg from '../assets/AgentX.jpeg';
import genaiImg from '../assets/Gen_AI.jpeg';

const Achievements = () => {
  const achievements = [
    {
      title: "Winner",
      event: "TechHack #4 Hackathon",
      desc: "Won 1st place for developing the Smart Drive App using AI and mobile technologies.",
      icon: <Trophy size={28} />,
      color: "from-yellow-400 to-amber-600",
      image: techhackImg
    },
    {
      title: "Runner Up",
      event: "HackAttack, AgentX, Gen-AI",
      desc: "Secured runner-up positions across multiple competitive hackathons with innovative prototypes.",
      icon: <Medal size={28} />,
      color: "from-gray-300 to-gray-500",
      images: [agentxImg, genaiImg]
    },
    {
      title: "Finalist",
      event: "Inoquest, Parsethon, TechXcelerate, ET Gen-AI",
      desc: "Reached the finals in various national-level hackathons including Visionova and ET Gen-AI.",
      icon: <Star size={28} />,
      color: "from-primary to-cyan-500"
    }
  ];

  return (
    <section id="achievements" className="py-24 px-6 md:px-12 relative z-10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Milestones & <span className="text-gradient">Achievements</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6"
          ></motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card group relative overflow-hidden text-center flex flex-col items-center p-8 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)] mb-6 transform group-hover:rotate-12 transition-transform duration-300`}>
                <div className="text-white">
                  {item.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
              <h4 className="text-primary font-medium mb-4">{item.event}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>

              {item.image && (
                <div className="mt-6 w-full h-40 rounded-xl overflow-hidden relative border border-white/10 group-hover:border-primary/30 transition-colors shadow-lg">
                  <img 
                    src={item.image} 
                    alt={item.event} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100" 
                  />
                </div>
              )}

              {item.images && (
                <div className="grid grid-cols-2 gap-3 mt-6 w-full">
                  {item.images.map((img, imgIdx) => (
                    <div key={imgIdx} className="h-28 rounded-xl overflow-hidden relative border border-white/10 group-hover:border-primary/30 transition-colors shadow-lg">
                      <img 
                        src={img} 
                        alt={`${item.event} - ${imgIdx}`} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100" 
                      />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
