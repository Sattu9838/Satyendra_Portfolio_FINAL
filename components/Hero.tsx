
import React from 'react';
import { Linkedin, Github, Mail, ArrowDown,FileText } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=2070')" }}
      >
        <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left flex flex-col items-center md:items-start">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-900/30 border border-blue-400/30 text-blue-300 text-sm font-medium mb-8 animate-pulse">
            Open to PM Opportunities
        </div>
        
        <h1 className="text-5xl md:text-8xl font-extrabold text-white tracking-tight mb-4">
          Satyendra Vishwakarma
        </h1>
        
        <h2 className="text-2xl md:text-4xl font-bold text-blue-400 mb-6">
          Aspiring Product Manager <span className= "text-gray-300 text">| IIT Bombay</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
          Data-driven problem solver with hands-on experience in Business Analysis, Growth, and Strategy. 
          B.Tech from <span className="text-white font-semibold">IIT Bombay</span>, specializing in scaling products through analytical rigor and user empathy.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <a href="#projects" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-500/20 active:scale-95 text-center">
            View My Work
          </a>
         <a href="https://drive.google.com/file/d/1M26ie2cMlY1WEHWpeL231KR0E9quChd1/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border-2 border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm text-center">
            View Resume 
         </a>

        </div>

        <div className="flex space-x-6">
          <a href="https://linkedin.com/in/satyendra-iitb/" target="_blank" className="text-gray-400 hover:text-white transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="https://github.com/Sattu9838" target="_blank" className="text-gray-400 hover:text-white transition-colors">
            <Github size={24} />
          </a>
          <a href="mailto:satyendravishwakarma529@gmail.com" className="text-gray-400 hover:text-white transition-colors">
            <Mail size={24} />
          </a>
        </div>
      </div>

      {/* Floating indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <ArrowDown size={32} />
      </div>
    </div>
  );
};

export default Hero;
