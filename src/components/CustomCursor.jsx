import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };
    
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Broad Fog Effect */}
      <motion.div
        className="fixed top-0 left-0 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.5 }}
      />
      {/* Core Lightning/Bright Fog */}
      <motion.div
        className="fixed top-0 left-0 w-32 h-32 bg-accent/40 rounded-full mix-blend-screen filter blur-[40px] pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 64,
          y: mousePosition.y - 64,
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.1 }}
      />
      {/* Tiny sharp center dot for precision */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full mix-blend-screen pointer-events-none z-[100] shadow-[0_0_10px_#fff]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
    </>
  );
};

export default CustomCursor;
