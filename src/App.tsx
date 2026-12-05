import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { FarmerDashboard } from './components/FarmerDashboard';
import { DigitalTwin } from './components/DigitalTwin';
import { DiseaseDetection } from './components/DiseaseDetection';
import { CommunityIntel } from './components/CommunityIntel';
import { WaterPlanner } from './components/WaterPlanner';
import { ImpactDashboard } from './components/ImpactDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { VoiceAssistant } from './components/VoiceAssistant';
import { Auth } from './components/Auth';
import { LandingPage } from './components/LandingPage';
import { AiInsights } from './components/AiInsights';
import { WeatherForecast } from './components/WeatherForecast';
import { GovSchemes } from './components/GovSchemes';
import { FarmReports } from './components/FarmReports';
import { SystemSettings } from './components/SystemSettings';
import { NotificationsCenter } from './components/NotificationsCenter';
import { FarmerProfile } from './components/FarmerProfile';
import { FarmerOnboarding } from './components/FarmerOnboarding';

const DashboardContent: React.FC = () => {
  const { user, activeView, needsOnboarding } = useApp();
  const [showAuth, setShowAuth] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);

  if (!user) {
    if (showAuth) {
      return <Auth />;
    }
    return <LandingPage onGetStarted={() => setShowAuth(true)} />;
  }

  if (needsOnboarding) {
    return <FarmerOnboarding />;
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-base)' }}>
      <Header onOpenMobileMenu={() => setMobileToolsOpen(true)} />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:pb-12 animate-soft-rise">
        {activeView === 'dashboard' && <FarmerDashboard />}
        {activeView === 'twin' && <DigitalTwin />}
        {activeView === 'disease' && <DiseaseDetection />}
        {activeView === 'maps' && <CommunityIntel />}
        {activeView === 'planner' && <WaterPlanner />}
        {activeView === 'impact' && <ImpactDashboard />}
        {activeView === 'admin' && <AdminDashboard />}
        {activeView === 'architecture' && <ArchitectureDiagram />}
        {activeView === 'voice' && <VoiceAssistant />}
        {activeView === 'insights' && <AiInsights />}
        {activeView === 'weather' && <WeatherForecast />}
        {activeView === 'schemes' && <GovSchemes />}
        {activeView === 'reports' && <FarmReports />}
        {activeView === 'settings' && <SystemSettings />}
        {activeView === 'notifications' && <NotificationsCenter />}
        {activeView === 'profile' && <FarmerProfile />}
      </main>
      <Sidebar mobileOpen={mobileToolsOpen} onCloseMobile={() => setMobileToolsOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}
