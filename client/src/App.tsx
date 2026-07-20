import React, { useState, useEffect } from 'react';
import { UserRole, TelemetryData, UserSession } from './types';
import { MasterNavbar } from './components/MasterNavbar';
import { TopKpiCards } from './components/TopKpiCards';
import { LoginPortal } from './components/LoginPortal';
import { VisitorPersonalDashboard } from './components/VisitorPersonalDashboard';
import { VisitorTravelCompanion } from './components/VisitorTravelCompanion';
import { AppCommandDock } from './components/AppCommandDock';
import { HamburgerNavMenu } from './components/HamburgerNavMenu';

// Modules 1 to 16
import { Module1_AIPlanner } from './components/Module1_AIPlanner';
import { Module2_SmartNavigation } from './components/Module2_SmartNavigation';
import { Module3_CrowdIntelligence } from './components/Module3_CrowdIntelligence';
import { Module4_FoodMerchAssistant } from './components/Module4_FoodMerchAssistant';
import { Module5_EmergencyAssistant } from './components/Module5_EmergencyAssistant';
import { Module6_AccessibilityAssistant } from './components/Module6_AccessibilityAssistant';
import { Module7_SmartNotifications } from './components/Module7_SmartNotifications';
import { Module8_ContextAIChat } from './components/Module8_ContextAIChat';
import { Module9_OrganizerDashboard } from './components/Module9_OrganizerDashboard';
import { Module10_PredictiveAnalytics } from './components/Module10_PredictiveAnalytics';
import { Module11_AnnouncementGen } from './components/Module11_AnnouncementGen';
import { Module12_SecurityIntelligence } from './components/Module12_SecurityIntelligence';
import { Module13_VendorIntelligence } from './components/Module13_VendorIntelligence';
import { Module14_SustainabilityDashboard } from './components/Module14_SustainabilityDashboard';
import { Module15_PostEventReport } from './components/Module15_PostEventReport';
import { Module16_MultilingualAssistant } from './components/Module16_MultilingualAssistant';

import { 
  Sparkles, 
  Compass, 
  Activity, 
  Utensils, 
  AlertTriangle, 
  HeartHandshake, 
  Bell, 
  Bot, 
  Users, 
  Cpu, 
  Megaphone, 
  ShieldAlert, 
  Store, 
  Leaf, 
  FileText,
  Globe
} from 'lucide-react';

export const App: React.FC = () => {
  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem('eventos_session') || sessionStorage.getItem('eventos_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeRole, setActiveRole] = useState<UserRole>(session?.role || 'visitor');
  const [activeModule, setActiveModule] = useState<string>(() => {
    if (session?.role === 'organizer') return 'organizer-dash';
    if (session?.role === 'security') return 'security-intel';
    if (session?.role === 'vendor') return 'vendor-intel';
    return 'visitor-dash';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);

  const handleLogin = (userSession: UserSession) => {
    setSession(userSession);
    setActiveRole(userSession.role);
    if (userSession.role === 'visitor') setActiveModule('visitor-dash');
    if (userSession.role === 'organizer') setActiveModule('organizer-dash');
    if (userSession.role === 'security') setActiveModule('security-intel');
    if (userSession.role === 'vendor') setActiveModule('vendor-intel');
  };

  const handleLogout = () => {
    localStorage.removeItem('eventos_session');
    sessionStorage.removeItem('eventos_session');
    setSession(null);
  };

  // Poll Telemetry Data every 4s
  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const res = await fetch('/api/telemetry');
        if (res.ok) {
          const data = await res.json();
          setTelemetry(data);
        }
      } catch (err) {
        setTelemetry({
          totalVisitors: 68450,
          maxCapacity: 75000,
          crowdDensity: 91.2,
          parkingOccupancy: 84.5,
          sustainabilityScore: 92,
          weather: { temp: 24, condition: 'Clear', humidity: 52, windKm: 12 },
          activeAlertsCount: 3,
          gates: [
            { id: 'Gate A (South)', occupancy: 88, status: 'RED', waitMin: 18, ratePerMin: 120 },
            { id: 'Gate B (West)', occupancy: 42, status: 'GREEN', waitMin: 3, ratePerMin: 210 },
            { id: 'Gate C (North)', occupancy: 55, status: 'YELLOW', waitMin: 7, ratePerMin: 180 },
            { id: 'Gate D (VIP)', occupancy: 28, status: 'GREEN', waitMin: 1, ratePerMin: 90 }
          ],
          parkingLots: [
            { id: 'Lot A (North)', occupancy: 96, status: 'FULL' },
            { id: 'Lot B (West)', occupancy: 78, status: 'OPEN' }
          ],
          restrooms: [
            { location: 'Concourse 1 West', waitMin: 2, status: 'LOW' },
            { location: 'Concourse 1 East', waitMin: 9, status: 'HIGH' }
          ],
          incidents: [
            { id: 'INC-101', type: 'Medical', title: 'Heat exhaustion at Sec 114', status: 'DISPATCHED', priority: 'HIGH', time: '2 mins ago' }
          ],
          sustainabilityMetrics: {
            co2AvoidedTons: 14.2,
            renewableEnergyPercent: 68,
            recyclingRatePercent: 84.5,
            waterSavedLiters: 12400
          }
        });
      }
    };

    fetchTelemetry();
    const timer = setInterval(fetchTelemetry, 4000);
    return () => clearInterval(timer);
  }, []);

  // Sync dark class on HTML root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Tab definitions strictly filtered by role
  const visitorTabs = [
    { id: 'visitor-dash', label: 'Personal Dashboard', icon: Sparkles },
    { id: 'planner', label: 'AI Planner', icon: Sparkles },
    { id: 'navigation', label: 'Smart Navigation', icon: Compass },
    { id: 'ai-chat', label: 'AI Copilot Chat', icon: Bot },
    { id: 'food-merch', label: 'Food Recommendations', icon: Utensils },
    { id: 'accessibility', label: 'Accessibility Assistant', icon: HeartHandshake },
    { id: 'emergency', label: 'Emergency Assistant', icon: AlertTriangle },
    { id: 'notifications', label: 'Personalized Alerts', icon: Bell },
    { id: 'multilingual', label: 'Multilingual AI', icon: Globe },
  ];

  const organizerTabs = [
    { id: 'organizer-dash', label: 'Live Operations Dashboard', icon: Users },
    { id: 'crowd-intel', label: 'Crowd Intelligence', icon: Activity },
    { id: 'predictive', label: 'AI Predictive Analytics', icon: Cpu },
    { id: 'announcement', label: 'Announcement Generator', icon: Megaphone },
    { id: 'sustainability', label: 'Sustainability Dashboard', icon: Leaf },
    { id: 'post-report', label: 'AI Executive Report Generator', icon: FileText },
  ];

  const securityTabs = [
    { id: 'security-intel', label: 'Incident Dashboard', icon: ShieldAlert },
    { id: 'crowd-intel', label: 'Crowd Alerts & Density', icon: Activity },
    { id: 'emergency', label: 'Emergency AI Assistant', icon: AlertTriangle },
    { id: 'notifications', label: 'Security Notifications', icon: Bell },
  ];

  const vendorTabs = [
    { id: 'vendor-intel', label: 'Demand Prediction & AI Sales', icon: Store },
    { id: 'food-merch', label: 'Inventory Insights & Stall Map', icon: Utensils },
    { id: 'predictive', label: 'Peak Hour Analytics', icon: Cpu },
  ];

  let currentTabs = visitorTabs;
  if (activeRole === 'organizer') currentTabs = organizerTabs;
  if (activeRole === 'security') currentTabs = securityTabs;
  if (activeRole === 'vendor') currentTabs = vendorTabs;

  // ROUTE PROTECTION: Render Login Portal if not logged in
  if (!session) {
    return <LoginPortal onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen pb-16">
      
      {/* Top Navbar */}
      <MasterNavbar
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        theme={theme}
        setTheme={setTheme}
        session={session}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Logged-in User Session Banner */}
        <div className="glass-panel p-4 mb-6 bg-slate-900/80 border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600/20 text-blue-400 font-bold flex items-center justify-center border border-blue-500/30">
              {session.role.charAt(0).toUpperCase()}
            </div>
            <div>
              <span className="font-bold text-white">Logged in as: {session.name}</span>
              <span className="text-slate-400 ml-2">({session.email})</span>
              <span className="ml-2 text-blue-400 font-semibold uppercase px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                {session.role} Dashboard
              </span>
            </div>
          </div>
          <span className="text-slate-500 font-mono text-[11px]">Session Authenticated @ {session.loggedAt}</span>
        </div>

        {/* Top Operational KPI Cards Banner - ONLY SHOW FOR ORGANIZERS, SECURITY, & VENDORS */}
        {activeRole !== 'visitor' && <TopKpiCards telemetry={telemetry} />}

        {/* Sub-Navigation Tabs Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 mb-6 scrollbar-thin border-b border-slate-800/80">
          {currentTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveModule(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/20 border border-violet-500/30'
                    : 'bg-[#161922] text-slate-400 hover:text-white hover:bg-[#1e2330] border border-white/[0.08]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Content Renderer */}
        <div className="transition-all duration-300">
          {activeModule === 'visitor-dash' && <VisitorTravelCompanion session={session} onSelectModule={setActiveModule} />}
          {activeModule === 'planner' && <Module1_AIPlanner />}
          {activeModule === 'navigation' && <Module2_SmartNavigation />}
          {activeModule === 'multilingual' && <Module16_MultilingualAssistant />}
          {activeModule === 'crowd-intel' && <Module3_CrowdIntelligence telemetry={telemetry} />}
          {activeModule === 'food-merch' && <Module4_FoodMerchAssistant />}
          {activeModule === 'emergency' && <Module5_EmergencyAssistant />}
          {activeModule === 'accessibility' && <Module6_AccessibilityAssistant />}
          {activeModule === 'notifications' && <Module7_SmartNotifications />}
          {activeModule === 'ai-chat' && <Module8_ContextAIChat />}
          {activeModule === 'organizer-dash' && <Module9_OrganizerDashboard telemetry={telemetry} />}
          {activeModule === 'predictive' && <Module10_PredictiveAnalytics />}
          {activeModule === 'announcement' && <Module11_AnnouncementGen />}
          {activeModule === 'security-intel' && <Module12_SecurityIntelligence />}
          {activeModule === 'vendor-intel' && <Module13_VendorIntelligence />}
          {activeModule === 'sustainability' && <Module14_SustainabilityDashboard telemetry={telemetry} />}
          {activeModule === 'post-report' && <Module15_PostEventReport />}
        </div>

        {/* Floating Apple/Linear Command Dock Navigation */}
        <AppCommandDock items={currentTabs} activeModule={activeModule} onSelectModule={setActiveModule} />

      </main>

      {/* Global Footer */}
      <footer className="mt-16 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        <p>© 2026 EventOS AI Platform • Multi-Agent Operating System for Mega Events</p>
      </footer>

    </div>
  );
};

export default App;
