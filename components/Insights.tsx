import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Tag } from 'lucide-react';
import { InsightCardProps } from '../types';

const Insights: React.FC = () => {
  const insights: InsightCardProps[] = [
    {
      title: "The Quality Issue",
      value: "250+",
      description: "Movies identified with high engagement (>100 raters) but critically low satisfaction (<3.0 stars). Immediate candidates for library review.",
      accent: "teal"
    },
    {
      title: "Tag Intelligence",
      value: "+12%",
      description: "Genome analysis revealed that 'Intelligent' & 'Atmospheric' tags drive a significantly higher rating lift compared to 'Action' heavy films.",
      accent: "purple"
    },
    {
      title: "User Segmentation",
      value: "5%",
      description: "Only 5% of users are 'Power Taggers,' yet they generate the metadata that powers discovery for the remaining 95% of the user base.",
      accent: "teal"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-cyber-black to-cyber-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-4xl font-bold mb-2">Key <span className="text-cyber-purple">Intelligence</span></h2>
          <div className="h-1 w-20 bg-cyber-purple rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((card, idx) => (
            <InsightCard key={idx} {...card} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const InsightCard: React.FC<InsightCardProps & { index: number }> = ({ title, value, description, accent, index }) => {
  const isTeal = accent === 'teal';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className={`relative p-8 rounded-2xl border bg-white/5 backdrop-blur-sm overflow-hidden group h-full
        ${isTeal ? 'border-cyber-teal/20 hover:border-cyber-teal/60' : 'border-cyber-purple/20 hover:border-cyber-purple/60'}
      `}
    >
      <div className={`absolute top-0 right-0 p-32 rounded-full blur-[80px] -mr-16 -mt-16 transition-opacity duration-500 opacity-0 group-hover:opacity-20
         ${isTeal ? 'bg-cyber-teal' : 'bg-cyber-purple'}
      `} />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-xl font-bold text-gray-200">{title}</h3>
          {index === 0 && <TrendingUp className={isTeal ? 'text-cyber-teal' : 'text-cyber-purple'} />}
          {index === 1 && <Tag className={isTeal ? 'text-cyber-teal' : 'text-cyber-purple'} />}
          {index === 2 && <Users className={isTeal ? 'text-cyber-teal' : 'text-cyber-purple'} />}
        </div>
        
        <div className={`text-6xl font-mono font-bold mb-6 tracking-tighter ${isTeal ? 'text-cyber-teal' : 'text-cyber-purple'}`}>
          {value}
        </div>
        
        <p className="text-gray-400 leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default Insights;