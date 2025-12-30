import React from 'react';
import { motion } from 'framer-motion';
import { Users, Film, Activity, Gem, AlertTriangle, ArrowRight } from 'lucide-react';

interface InsightData {
  icon: React.ElementType;
  title: string;
  description: string;
  stat: string;
  accent: string;
}

const insights: InsightData[] = [
  {
    icon: Users,
    title: "Power Users Are Your Competitive Advantage",
    description: "While Power Users represent only 25% of 138K users, they generate 67% of engagement. These 34K users rate 3.5x more selectively (avg 3.5★) than casual users (avg 3.8★), making them your most discerning critics.",
    stat: "542 Power Users = 255,000 ratings",
    accent: "teal"
  },
  {
    icon: Film,
    title: "Quality ≠ Volume",
    description: "Film-Noir leads quality at 4.0★ but Drama dominates volume with 13,062 movies. Most genres are 'Highly Divisive', meaning broad genre-based recommendations fail. Audiences need attribute-level targeting.",
    stat: "Drama 13K vs Film-Noir 4.0★",
    accent: "gold"
  },
  {
    icon: Activity,
    title: "Genome Tags Are the Secret Weapon",
    description: "Top attributes like 'brilliant' and 'skinhead' deliver +15.16% rating lift, while toxic tags like 'waste of time' drag -23.98% performance. Attributes predict success better than genre, director, or cast.",
    stat: "+15.16% vs -23.98% rating lift",
    accent: "gold"
  },
  {
    icon: Gem,
    title: "Hidden Gems Worth $500K+",
    description: "Movies like Marshland (3.9★ with only 5 raters) represent pure opportunity. Promoting just 50 Hidden Gems to Power Users could yield +25% discovery rate and immediate engagement lift with zero acquisition cost.",
    stat: "50 Hidden Gems → +25% discovery",
    accent: "teal"
  },
  {
    icon: AlertTriangle,
    title: "2,130 Quality Issues Damaging Trust",
    description: "Ace Ventura (38K raters, 3.0★) exemplifies the problem: massive visibility doesn't equal satisfaction. High-engagement, low-rating movies damage user trust. Auditing these is critical.",
    stat: "2,130 movies flagged for investigation",
    accent: "red"
  }
];

const KeyInsights: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-cyber-black to-cyber-charcoal relative overflow-hidden">
       {/* Background Elements */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-cyber-teal rounded-full blur-[100px]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyber-purple rounded-full blur-[120px]"></div>
       </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16 text-center md:text-left"
        >
          <h4 className="text-cyber-gold font-mono text-sm tracking-widest mb-2 uppercase">The Narrative Arc</h4>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">The Story: From Data to <span className="text-white border-b-4 border-cyber-teal">Decisions</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8">
          {insights.map((item, idx) => (
            <InsightRow key={idx} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface InsightRowProps {
  item: InsightData;
  index: number;
}

const InsightRow: React.FC<InsightRowProps> = ({ item, index }) => {
  const getAccentColor = (color: string) => {
    switch(color) {
      case 'gold': return 'text-cyber-gold border-cyber-gold/30 bg-cyber-gold/5';
      case 'red': return 'text-cyber-red border-cyber-red/30 bg-cyber-red/5';
      default: return 'text-cyber-teal border-cyber-teal/30 bg-cyber-teal/5';
    }
  };

  const getIconColor = (color: string) => {
    switch(color) {
        case 'gold': return 'text-cyber-gold';
        case 'red': return 'text-cyber-red';
        default: return 'text-cyber-teal';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative flex flex-col md:flex-row items-stretch gap-6 p-1 rounded-2xl bg-gradient-to-r from-white/5 to-transparent hover:from-white/10 transition-all`}
    >
      <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${
          item.accent === 'gold' ? 'bg-cyber-gold' : 
          item.accent === 'red' ? 'bg-cyber-red' : 'bg-cyber-teal'
      } opacity-50 group-hover:opacity-100 transition-opacity`}></div>

      {/* Icon Area */}
      <div className="flex items-center justify-center p-6 md:w-48 shrink-0">
        <div className={`p-4 rounded-full bg-black/40 border border-white/10 shadow-lg group-hover:scale-110 transition-transform duration-300 ${getIconColor(item.accent)}`}>
           <item.icon size={32} />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 py-6 pr-6 flex flex-col justify-center">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
            {item.title}
        </h3>
        <p className="text-gray-400 leading-relaxed mb-4">
            {item.description}
        </p>
      </div>

      {/* Stat Box */}
      <div className="md:w-64 shrink-0 flex items-center p-6 bg-black/20 md:border-l border-white/5">
         <div className={`w-full p-4 rounded-lg border ${getAccentColor(item.accent)}`}>
            <div className="text-xs font-mono uppercase tracking-wider opacity-70 mb-1">Key Stat</div>
            <div className="font-bold text-lg leading-tight flex items-center gap-2">
                {item.stat}
                <ArrowRight size={14} className="opacity-50" />
            </div>
         </div>
      </div>
    </motion.div>
  );
};

export default KeyInsights;