
import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-3xl font-bold tracking-tight">Satyendra Vishwakarma</h3>
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed">
              Associate Product Manager focusing on data-driven growth and impactful user experiences.
            </p>
            {/* <div className="flex gap-4">
                <a href="#" className="p-2 bg-slate-800 rounded-lg text-gray-400 hover:text-white transition-colors"><Linkedin size={20}/></a>
                <a href="#" className="p-2 bg-slate-800 rounded-lg text-gray-400 hover:text-white transition-colors"><Github size={20}/></a>
                <a href="#" className="p-2 bg-slate-800 rounded-lg text-gray-400 hover:text-white transition-colors"><Mail size={20}/></a>
            </div> */}
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#experience" className="hover:text-white transition-colors">Experience</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Skills</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Connect</h4>
            <p className="text-gray-400 mb-4">satyendravishwakarma529@gmail.com</p>
            <p className="text-gray-400">+91 98386 96307</p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-300 text-sm">© 2025 Satyendra Vishwakarma. All rights reserved.</p>
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-[10px] text-gray-300 uppercase tracking-widest font-bold">
            Built with love & Passion
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
