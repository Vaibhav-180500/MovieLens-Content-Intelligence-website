import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Database, Code, BarChart3, Layers, Github } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToDashboard = () => {
    const dashboardElement = document.getElementById('dashboard-section');
    if (dashboardElement) {
      dashboardElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center bg-cyber-black">
      {/* Video Background Layer */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video 
          className="w-full h-full object-cover"
          autoPlay 
          muted 
          loop 
          playsInline
          poster="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop"
        >
          <source src="https://nlzipvzozusjmqckofuo.supabase.co/storage/v1/object/public/Video%20Files/Cinematic_Movie_Poster_Pan_Video.webm" type="video/webm" />
        </video>
        
        {/* Overlay - "Little black opacity" to ensure text readability */}
        <div className="absolute inset-0 bg-black/60" />
        
        {/* Gradient for smooth transition to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-black to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-black/60 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <h2 className="text-cyber-teal font-mono text-lg mb-4 tracking-widest uppercase">
            Data Analytics Project
          </h2>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-2xl">
            Decoding the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-teal to-cyber-purple">Genome</span> of Cinema
          </h1>
          <p className="text-gray-300 text-xl md:text-2xl max-w-2xl mx-auto mb-10 drop-shadow-md">
            End-to-End Analytics: From Raw Data to Content Intelligence.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 229, 255, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToDashboard}
              className="px-8 py-4 bg-cyber-teal text-black font-bold text-lg rounded-full transition-colors flex items-center gap-2 shadow-lg shadow-cyber-teal/20"
            >
              View the Dashboard
              <ChevronDown size={20} />
            </motion.button>

            <motion.a
              href="https://github.com/Vaibhav-180500/MovieLens-Content-Intelligence-dbt-Snowflake-Tableau"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 text-white font-bold text-lg rounded-full transition-colors flex items-center gap-2 border border-white/20 backdrop-blur-sm"
            >
              <Github size={20} />
              Full Project on GitHub
            </motion.a>
          </div>
        </motion.div>

        {/* Floating Tech Stack Card */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 mx-auto max-w-2xl p-6 rounded-2xl bg-cyber-glass border border-white/10 backdrop-blur-md shadow-2xl flex flex-wrap justify-around gap-6"
        >
          <TechItem icon={Database} label="Snowflake" />
          <TechItem icon={Layers} label="dbt" />
          <TechItem icon={Code} label="SQL" />
          <TechItem icon={BarChart3} label="Tableau" />
        </motion.div>
      </div>
    </section>
  );
};

const TechItem = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <div className="flex flex-col items-center gap-2 text-gray-300 hover:text-cyber-teal transition-colors">
    <Icon size={32} strokeWidth={1.5} />
    <span className="text-sm font-mono font-semibold">{label}</span>
  </div>
);

export default Hero;