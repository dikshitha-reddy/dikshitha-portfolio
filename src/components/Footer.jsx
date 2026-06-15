import React from 'react';
import { Terminal, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black/20 backdrop-blur-md relative z-10">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Terminal size={20} className="text-primary" />
            <span className="font-bold text-lg tracking-tight text-white">Dikshitha<span className="text-primary">.dev</span></span>
          </div>
          
          <p className="text-sm text-gray-400 flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500 fill-red-500 mx-1" /> and React.js
          </p>
          
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Dikshitha Reddy Akkali. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
