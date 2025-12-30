import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Target } from 'lucide-react';

const Challenge: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-20 bg-cyber-black relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-cyber-purple/5 skew-x-12 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-10 border-l-4 border-cyber-purple pl-6">
            The Business <br /> <span className="text-gray-500">Conflict</span>
          </h2>

          <div className="space-y-8">
            <div className="group">
              <div className="flex items-start gap-4 mb-2">
                <div className="p-3 rounded-lg bg-red-500/10 text-red-400 group-hover:bg-red-500/20 transition-colors">
                  <AlertCircle size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-white">The Problem</h3>
              </div>
              <p className="pl-14 text-gray-400 leading-relaxed text-lg">
                The platform holds <span className="text-white font-bold">27,000+ movies</span> but suffers from inconsistent engagement. 
                High-quality content gets buried ("Hidden Gems") while algorithm gaps cause irrelevant recommendations, leading to user churn.
              </p>
            </div>

            <div className="group">
              <div className="flex items-start gap-4 mb-2">
                <div className="p-3 rounded-lg bg-cyber-teal/10 text-cyber-teal group-hover:bg-cyber-teal/20 transition-colors">
                  <Target size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-white">The Objective</h3>
              </div>
              <p className="pl-14 text-gray-400 leading-relaxed text-lg">
                Engineer a robust data pipeline to identify underperforming assets, decode user tagging behavior, and optimize content ROI through actionable intelligence.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Abstract Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[500px] w-full bg-cyber-charcoal rounded-3xl overflow-hidden border border-white/5 shadow-2xl"
        >
          {/* Abstract CSS Art representing fragmentation */}
          <div className="absolute inset-0 flex flex-wrap content-start p-4 gap-2">
             {Array.from({ length: 40 }).map((_, i) => (
               <motion.div
                 key={i}
                 className="bg-gray-800 rounded-md"
                 style={{
                   width: Math.random() * 80 + 40 + 'px',
                   height: Math.random() * 80 + 40 + 'px',
                   opacity: Math.random() * 0.5 + 0.1,
                 }}
                 animate={{
                   y: [0, Math.random() * 20 - 10, 0],
                   opacity: [0.1, 0.3, 0.1]
                 }}
                 transition={{
                   duration: Math.random() * 5 + 3,
                   repeat: Infinity,
                   ease: "easeInOut"
                 }}
               />
             ))}
             
             {/* Highlighted 'Hidden Gems' */}
             <motion.div 
               className="absolute top-1/3 left-1/3 w-32 h-32 bg-cyber-teal/20 border-2 border-cyber-teal rounded-lg flex items-center justify-center z-10 backdrop-blur-sm shadow-[0_0_30px_rgba(0,229,255,0.3)]"
               animate={{ scale: [1, 1.05, 1] }}
               transition={{ duration: 2, repeat: Infinity }}
             >
                <span className="font-mono text-cyber-teal font-bold">HIDDEN_GEM</span>
             </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Challenge;