import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  PieChart, 
  Users, 
  TrendingUp, 
  Target, 
  AlertTriangle, 
  Film, 
  Search, 
  Calendar,
  Globe
} from 'lucide-react';

const TABLEAU_VIZ_URL = "https://public.tableau.com/views/Book1_17670199201540/MovieLensContentIntelligence?:showVizHome=no&:embed=true";
const TABLEAU_PROFILE_URL = "https://public.tableau.com/app/profile/vaibhav.kumar3519/viz/Book1_17670199201540/MovieLensContentIntelligence";

const DASHBOARDS = [
  { id: '01', title: 'User Intelligence - Engagement Tiers', insight: 'Discover how user behavior splits into distinct segments. Power Users drive 67% of platform activity but rate more critically (3.5★), while Casual Users are more generous (3.8★). This 8x engagement gap demands personalized recommendation strategies.', icon: Users, color: 'teal' },
  { id: '02', title: 'User Intelligence - Tagging Behavior', insight: 'Only 5-10% of users actively tag content, yet these "High Taggers" contribute 261 tags on average. This analysis reveals the metadata contributors who power recommendation algorithms and why retaining them is critical.', icon: Target, color: 'purple' },
  { id: '03', title: 'Genre Performance - Quality vs. Engagement', insight: 'Film-Noir leads quality (4.0★) but Drama dominates volume (13K movies). This paradox reveals catalog imbalance: over-indexing on mainstream volume while under-serving quality-seeking Power Users with niche preferences.', icon: PieChart, color: 'teal' },
  { id: '04', title: 'Genre Performance - Polarization Analysis', insight: '"Highly Divisive" genres (rating std dev >1.0) reveal audience fragmentation. Horror, Sci-Fi, and Fantasy split viewers sharply, requiring personalized recommendations rather than broad promotion to avoid alienating segments.', icon: Globe, color: 'red' },
  { id: '05', title: 'Movie Performance Analysis', insight: 'Individual movie performance ranked by engagement score and rating consistency. Identifies top performers (The Shawshank Redemption: 4.45★, 67K raters) and bottom performers requiring investigation or removal from featured placements.', icon: Film, color: 'gold' },
  { id: '06', title: 'Attribute Impact - Tag Effectiveness', insight: '1,128 genome tags ranked by rating lift. Tags like "brilliant" (+15% lift) predict success; "waste of time" (-24% drag) predicts failure. This effectiveness matrix guides content acquisition and algorithm weighting.', icon: TrendingUp, color: 'teal' },
  { id: '07', title: 'Attribute Impact - High-Impact Tags', insight: 'Top-performing attributes visualized by relevance score and rating correlation. Movies tagged "atmospheric," "cerebral," or "thought-provoking" consistently achieve 4.0+ ratings—better predictors than genre alone.', icon: Target, color: 'purple' },
  { id: '08', title: 'Content Opportunities - Hidden Gems', insight: '50+ high-quality movies (>3.8★) remain buried with fewer than 50 raters. Each represents missed revenue—users who would love these films never discover them. Prioritized promotion list with estimated audience reach included.', icon: Search, color: 'gold' },
  { id: '09', title: 'Content Opportunities - Quality Issues', insight: '2,130 movies with high visibility (100+ raters) but low satisfaction (<3.0★) damage brand trust. Featured failures like "Ace Ventura" (3.0★, 38K raters) create expectation mismatches that drive churn.', icon: AlertTriangle, color: 'red' },
];

const Dashboard: React.FC = () => {

  const getCardStyle = (color: string) => {
    switch(color) {
        case 'purple': return 'hover:border-cyber-purple/50';
        case 'gold': return 'hover:border-cyber-gold/50';
        case 'red': return 'hover:border-cyber-red/50';
        default: return 'hover:border-cyber-teal/50';
    }
  };

  const getIconStyle = (color: string) => {
      switch(color) {
          case 'purple': return 'text-cyber-purple bg-cyber-purple/10';
          case 'gold': return 'text-cyber-gold bg-cyber-gold/10';
          case 'red': return 'text-cyber-red bg-cyber-red/10';
          default: return 'text-cyber-teal bg-cyber-teal/10';
      }
  };

  return (
    <section id="dashboard-section" className="py-24 px-4 md:px-8 bg-cyber-black relative overflow-hidden">
       {/* Background gradient */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-cyber-teal/5 blur-3xl pointer-events-none" />

       <div className="max-w-[1600px] mx-auto relative z-10">
          {/* Header */}
          <div className="mb-12 text-center md:text-left">
            <h4 className="text-cyber-teal font-mono text-sm tracking-widest mb-2 uppercase">The Command Center</h4>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Explore the Analysis: <span className="text-gray-400">Interactive Dashboards</span></h2>
            <p className="text-gray-400 mt-2">Interact with the visualization on the left. Explore perspectives on the right.</p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 h-full">
            
            {/* Left Column: Tableau Iframe (Responsive) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="xl:col-span-9 bg-cyber-charcoal rounded-xl border border-white/10 overflow-hidden shadow-2xl relative h-[600px] xl:h-[850px]"
            >
               <iframe 
                  src={TABLEAU_VIZ_URL}
                  className="w-full h-full border-0"
                  title="Tableau Dashboard"
               />
            </motion.div>

            {/* Right Column: Dashboard Navigation (Interactive List) */}
            <div className="xl:col-span-3 flex flex-col h-[600px] xl:h-[850px]">
                <div className="flex-1 overflow-y-auto pr-2 space-y-4 pb-4">
                    <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest sticky top-0 bg-cyber-black/95 backdrop-blur py-4 z-10 border-b border-white/5 mb-2">
                        9 Perspectives
                    </h3>
                    
                    {DASHBOARDS.map((dash, idx) => (
                        <motion.a
                          key={dash.id}
                          href={TABLEAU_PROFILE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={{ scale: 1.02, translateY: -5 }}
                          className={`block p-5 rounded-xl border border-white/5 bg-cyber-charcoal cursor-pointer group transition-all relative overflow-hidden ${getCardStyle(dash.color)}`}
                        >
                          <div className="flex items-start justify-between mb-3 relative z-10">
                            <div className={`p-2 rounded-lg ${getIconStyle(dash.color)}`}>
                              <dash.icon size={20} />
                            </div>
                            <div className="text-xs font-mono text-gray-600">#{dash.id}</div>
                          </div>
                          
                          <h3 className="text-base font-bold text-gray-200 group-hover:text-white mb-2 relative z-10">
                            {dash.title}
                          </h3>
                          
                          <p className="text-xs text-gray-400 leading-relaxed relative z-10">
                            {dash.insight}
                          </p>
                        </motion.a>
                    ))}
                    
                    <div className="pt-4 text-center">
                       <a 
                          href={TABLEAU_PROFILE_URL} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-block text-xs font-bold text-cyber-teal hover:text-white border-b border-cyber-teal hover:border-white transition-colors pb-1"
                        >
                          View Full Gallery on Tableau Public
                        </a>
                    </div>
                </div>
            </div>
          </div>
       </div>
    </section>
  );
};

export default Dashboard;