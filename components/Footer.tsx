import React from 'react';
import { Github, Linkedin, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cyber-charcoal py-16 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mb-8"
        >
          <h3 className="text-2xl font-bold text-white mb-2">Built by Vaibhav Kumar</h3>
          <p className="text-gray-500">Data Analytics Specialist</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
           <FooterLink icon={Github} label="GitHub" href="https://github.com/Vaibhav-180500" />
           <FooterLink icon={Linkedin} label="LinkedIn" href="https://www.linkedin.com/in/vaibhav-kumar1805/" />
           <FooterLink icon={Briefcase} label="Portfolio" href="https://vaibhav-kumar-analyst.netlify.app/" />
        </div>
        
        <div className="mt-12 text-xs text-gray-700 font-mono">
           © {new Date().getFullYear()} MOVIELENS INTELLIGENCE PROJECT. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ icon: Icon, label, href }: { icon: any, label: string, href: string }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ 
      skewX: -10, 
      color: '#00E5FF',
      textShadow: '2px 2px 0px rgba(187, 134, 252, 0.5)'
    }}
    className="flex items-center gap-2 px-6 py-3 bg-white/5 rounded border border-white/10 text-gray-300 transition-all hover:bg-white/10"
  >
    <Icon size={18} />
    <span className="font-bold">{label}</span>
  </motion.a>
);

export default Footer;