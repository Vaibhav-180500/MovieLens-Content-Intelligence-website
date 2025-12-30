import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Rocket, Crosshair, Star } from 'lucide-react';

const StrategicRecommendations: React.FC = () => {
  return (
    <section className="py-24 bg-cyber-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-cyber-purple font-mono text-sm tracking-widest mb-2 uppercase">The Solution</h4>
          <h2 className="text-4xl md:text-5xl font-bold">The Action Plan: <span className="text-cyber-teal">3-Tier Roadmap</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Immediate */}
          <StrategyColumn 
            icon={Zap}
            title="IMMEDIATE ACTIONS"
            timeline="Week 1-2"
            color="teal"
            delay={0}
            actions={[
                {
                    title: "Promote 50 Hidden Gems",
                    desc: "Featured placements to Power Users. +25% discovery rate.",
                    effort: 1,
                    impact: 5
                },
                {
                    title: "Audit Top 50 Quality Issues",
                    desc: "Fix metadata or delist. Prevent churn.",
                    effort: 2,
                    impact: 4
                },
                {
                    title: "Weight Algo by Power Users",
                    desc: "Increase signal from 542 elite raters.",
                    effort: 2,
                    impact: 4
                }
            ]}
          />

          {/* Column 2: Short-Term */}
          <StrategyColumn 
            icon={Rocket}
            title="SHORT-TERM ACTIONS"
            timeline="Month 1-3"
            color="gold"
            delay={0.2}
            actions={[
                {
                    title: "Remarket 62 High-Potential Movies",
                    desc: "Update tagging. +15% rating lift.",
                    effort: 2,
                    impact: 4
                },
                {
                    title: "Implement 4-Tier Segmentation",
                    desc: "Personalize for Power/Regular/Casual. +40% accuracy.",
                    effort: 3,
                    impact: 5
                },
                {
                    title: "Genome Tag Acquisition",
                    desc: "Prioritize 'brilliant', 'atmospheric'. Avoid 'boring'.",
                    effort: 1,
                    impact: 4
                }
            ]}
          />

          {/* Column 3: Long-Term */}
          <StrategyColumn 
            icon={Crosshair}
            title="LONG-TERM ACTIONS"
            timeline="Quarter 2+"
            color="purple"
            delay={0.4}
            actions={[
                {
                    title: "Rebuild Rec Engine",
                    desc: "Genome tags as primary signal. +40% accuracy.",
                    effort: 3,
                    impact: 5
                },
                {
                    title: "Predictive Content Scoring",
                    desc: "Pre-acquisition prediction. Reduce flops to <5%.",
                    effort: 4,
                    impact: 5
                },
                {
                    title: "Continuous Monitoring DB",
                    desc: "Real-time quality & churn detection.",
                    effort: 2,
                    impact: 4
                }
            ]}
          />

        </div>
      </div>
    </section>
  );
};

interface Action {
    title: string;
    desc: string;
    effort: number; // 1-4 scale
    impact: number; // 1-5 scale
}

const StrategyColumn = ({ icon: Icon, title, timeline, color, delay, actions }: { icon: any, title: string, timeline: string, color: string, delay: number, actions: Action[] }) => {
    
    const getColorClass = (c: string) => {
        if (c === 'teal') return 'text-cyber-teal border-cyber-teal';
        if (c === 'gold') return 'text-cyber-gold border-cyber-gold';
        return 'text-cyber-purple border-cyber-purple';
    };

    const getBgClass = (c: string) => {
        if (c === 'teal') return 'bg-cyber-teal';
        if (c === 'gold') return 'bg-cyber-gold';
        return 'bg-cyber-purple';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            className="flex flex-col h-full"
        >
            <div className={`flex items-center gap-3 mb-6 pb-4 border-b ${getColorClass(color)} border-opacity-30 min-h-[5rem]`}>
                <div className={`p-2 rounded ${getBgClass(color)} text-black`}>
                    <Icon size={20} />
                </div>
                <div>
                    <h3 className={`font-bold tracking-wider ${getColorClass(color).split(' ')[0]}`}>{title}</h3>
                    <span className="text-xs text-gray-500 font-mono uppercase">{timeline}</span>
                </div>
            </div>

            <div className="space-y-4 flex-1">
                {actions.map((action, i) => (
                    <div key={i} className="p-5 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 transition-colors group h-[13rem] flex flex-col justify-between">
                        <div>
                            <h4 className="font-bold text-white mb-2 group-hover:text-gray-200 leading-tight min-h-[3rem] flex items-center">{action.title}</h4>
                            <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">{action.desc}</p>
                        </div>
                        
                        {/* Effort vs Impact Visual */}
                        <div className="flex items-center justify-between text-xs font-mono text-gray-500 mt-4 pt-4 border-t border-white/5">
                             <div className="flex flex-col gap-1">
                                <span>EFFORT</span>
                                <div className="flex gap-0.5">
                                    {[1,2,3,4].map(v => (
                                        <div key={v} className={`w-3 h-1 rounded-sm ${v <= action.effort ? 'bg-gray-500' : 'bg-gray-800'}`}></div>
                                    ))}
                                </div>
                             </div>
                             <div className="flex flex-col gap-1 items-end">
                                <span>IMPACT</span>
                                <div className="flex gap-0.5 text-yellow-500">
                                    {[1,2,3,4,5].map(v => (
                                        <Star key={v} size={8} fill={v <= action.impact ? "currentColor" : "none"} className={v <= action.impact ? "opacity-100" : "opacity-20"} />
                                    ))}
                                </div>
                             </div>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default StrategicRecommendations;