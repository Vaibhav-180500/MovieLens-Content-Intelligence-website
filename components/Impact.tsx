import React from 'react';
import { motion } from 'framer-motion';

const Impact: React.FC = () => {
  return (
    <section className="py-32 bg-cyber-charcoal text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
            <h4 className="text-cyber-teal font-mono text-sm tracking-widest mb-2 uppercase">The Payoff</h4>
            <h2 className="text-4xl md:text-5xl font-bold">Projected Outcomes: <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-teal to-cyber-purple">Data-Driven Growth</span></h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
           {/* Metrics Grid */}
           <div className="grid grid-cols-2 gap-x-8 gap-y-12">
               <MetricItem value="+20%" label="Platform Watch Time" sub="Driven by personalization" color="text-white" />
               <MetricItem value="+40%" label="Rec Accuracy" sub="Algorithm redesign" color="text-cyber-teal" />
               <MetricItem value="-15%" label="User Churn" sub="Quality assurance" color="text-cyber-red" />
               <MetricItem value="$5M" label="Annual Impact" sub="Optimized content ROI" color="text-cyber-gold" />
           </div>

           {/* Chart */}
           <div className="bg-black/30 rounded-2xl p-8 border border-white/5 relative h-[400px] flex flex-col">
               <h3 className="text-gray-400 font-mono text-sm mb-6 uppercase tracking-wider">Growth Trajectory (12 Months)</h3>
               
               <div className="relative flex-1 w-full">
                  <GrowthChart />
               </div>
               
               <div className="flex justify-between text-xs text-gray-500 font-mono mt-4 pt-4 border-t border-white/10">
                  <span>CURRENT STATE</span>
                  <span>6 MONTHS</span>
                  <span>12 MONTHS</span>
               </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const MetricItem = ({ value, label, sub, color }: { value: string, label: string, sub: string, color: string }) => (
  <motion.div 
    initial={{ y: 30, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <div className={`text-6xl md:text-7xl font-black ${color} tracking-tighter mb-2`}>
      {value}
    </div>
    <div className="text-lg font-bold text-gray-200">{label}</div>
    <div className="text-sm text-gray-500 font-mono">{sub}</div>
  </motion.div>
);

const GrowthChart = () => {
    return (
        <svg className="w-full h-full overflow-visible" viewBox="0 0 400 200" preserveAspectRatio="none">
            <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
                </linearGradient>
            </defs>
            
            {/* Grid lines */}
            <line x1="0" y1="50" x2="400" y2="50" stroke="#333" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="0" y1="100" x2="400" y2="100" stroke="#333" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="0" y1="150" x2="400" y2="150" stroke="#333" strokeDasharray="4 4" strokeWidth="1" />

            {/* The Path */}
            <motion.path
                d="M 0 180 C 100 180, 150 150, 200 100 S 300 20, 400 10"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />
            
            {/* Area under curve (simplified visual) */}
            <motion.path
                d="M 0 180 C 100 180, 150 150, 200 100 S 300 20, 400 10 V 200 H 0 Z"
                fill="url(#gradient)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5 }}
            />

            {/* Points */}
            <motion.circle cx="0" cy="180" r="4" fill="white" initial={{scale: 0}} whileInView={{scale: 1}} transition={{delay: 0}} />
            <motion.circle cx="200" cy="100" r="4" fill="white" initial={{scale: 0}} whileInView={{scale: 1}} transition={{delay: 1}} />
            <motion.circle cx="400" cy="10" r="4" fill="white" initial={{scale: 0}} whileInView={{scale: 1}} transition={{delay: 2}} />
        </svg>
    );
};

export default Impact;