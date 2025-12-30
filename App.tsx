import React from 'react';
import Hero from './components/Hero';
import Challenge from './components/Challenge';
import Architecture from './components/Architecture';
import KeyInsights from './components/KeyInsights';
import StrategicRecommendations from './components/StrategicRecommendations';
import Dashboard from './components/Dashboard';
import Impact from './components/Impact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cyber-black text-white selection:bg-cyber-teal selection:text-black">
      <Hero />
      <Challenge />
      <Architecture />
      <Dashboard />
      <KeyInsights />
      <StrategicRecommendations />
      <Impact />
      <Footer />
    </div>
  );
};

export default App;