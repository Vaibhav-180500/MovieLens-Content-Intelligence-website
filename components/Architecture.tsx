import React from 'react';
import { motion } from 'framer-motion';
import { Database, RefreshCw, Box, MonitorPlay } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: "Ingestion",
    tech: "Snowflake",
    desc: "Raw MovieLens data (20M+ ratings) loaded into Snowflake staging areas. Validated schemas and implemented incremental loading patterns.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20"
  },
  {
    icon: RefreshCw,
    title: "Transformation",
    tech: "dbt (Data Build Tool)",
    desc: "Complex modeling to fix 'Cartesian product' issues. Implemented pre-aggregation strategies to handle high-volume tagging data efficiently.",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20"
  },
  {
    icon: Box,
    title: "The Model",
    tech: "Star Schema",
    desc: "Creation of the 'Content Opportunities' analytical mart. Fact tables for ratings joined with dim tables for movies, tags, and genome scores.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20"
  },
  {
    icon: MonitorPlay,
    title: "Visualization",
    tech: "Tableau",
    desc: "Final delivery via interactive dashboards. Enabled stakeholders to filter by genre, release year, and hidden-gem probability score.",
    color: "text-cyber-teal",
    bg: "bg-cyber-teal/10",
    border: "border-cyber-teal/20"
  }
];

const Architecture: React.FC = () => {
  return (
    <section className="py-32 bg-cyber-black relative">
       <div className="max-w-5xl mx-auto px-6">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">The Data <span className="text-cyber-teal">Architecture</span></h2>
          <p className="text-gray-400">From raw chaos to structured intelligence.</p>
        </motion.div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gray-700 to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-gray-900 border-2 border-white rounded-full z-10 md:-translate-x-1/2 mt-6 md:mt-0 shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>

                {/* Content Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                   <div className={`p-6 rounded-2xl border ${step.border} ${step.bg} hover:bg-opacity-20 transition-all duration-300 backdrop-blur-sm group`}>
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`p-3 rounded-lg bg-black/50 ${step.color}`}>
                          <step.icon size={24} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{step.title}</h3>
                          <span className={`text-xs font-mono uppercase tracking-wider ${step.color}`}>{step.tech}</span>
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {step.desc}
                      </p>
                   </div>
                </div>

                {/* Empty side for balance */}
                <div className="hidden md:block w-1/2" />

              </motion.div>
            ))}
          </div>
        </div>
       </div>
    </section>
  );
};

export default Architecture;