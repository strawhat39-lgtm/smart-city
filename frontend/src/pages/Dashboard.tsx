import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { TopNav } from '../components/layout/TopNav';
import { DashboardOverview } from '../components/dashboard/DashboardOverview';
import { LiveMap } from '../components/map/LiveMap';
import { AnalyticsView } from '../components/analytics/AnalyticsView';
import { AlertsView } from '../components/alerts/AlertsView';
import { AIInsights } from '../components/ai/AIInsights';
import { Bin, Alert, Truck, ActivityEvent } from '../types';
import { api } from '../lib/api';
import { Loader2 } from 'lucide-react';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bins, setBins] = useState<Bin[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [trucks, setTrucks] = useState<Truck[]>([]);
  const [activities, setActivities] = useState<ActivityEvent[]>([
    { id: 'act-init', message: 'System connected to backend. Synchronizing...', timestamp: new Date().toISOString(), type: 'info' }
  ]);
  const [isLoading, setIsLoading] = useState(true);
  const [stressMultiplier, setStressMultiplier] = useState(1);

  // Fetch initial data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [binsData, alertsData, trucksData] = await Promise.all([
          api.get('/bins'),
          api.get('/alerts?active=true'),
          api.get('/trucks')
        ]);

        setBins(binsData);
        setAlerts(alertsData);
        setTrucks(trucksData);
        
        setActivities(prev => [{
          id: `act-sync-${Date.now()}`,
          message: `Data synchronized successfully. monitoring ${binsData.length} bins.`,
          timestamp: new Date().toISOString(),
          type: 'info'
        }, ...prev]);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    
    // Refresh data every 10 seconds for real-time updates from backend
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const markAlertAsRead = async (id: string) => {
    try {
      await api.put(`/alerts/${id}`, { resolved: true });
      setAlerts(alerts.map(a => a.id === id ? { ...a, read: true } : a));
    } catch (err) {
      console.error('Failed to update alert:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
          <p className="text-white/60 text-sm tracking-widest uppercase">Synchronizing with Command Center...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Background ambient glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[150px] animate-ambient-drift" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-green-900/10 blur-[150px] animate-ambient-drift" style={{ animationDelay: '-7s' }} />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] rounded-full bg-purple-900/10 blur-[120px] animate-ambient-drift" style={{ animationDelay: '-3s' }} />
      </div>

      <div className="z-10 flex h-full w-full">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          <TopNav alerts={alerts} />
          
          <main className="flex-1 overflow-y-auto p-6 scroll-smooth custom-scrollbar">
            <div className="max-w-7xl mx-auto">
              {activeTab === 'dashboard' && (
                <DashboardOverview 
                  bins={bins} 
                  alerts={alerts} 
                  trucks={trucks} 
                  activities={activities}
                  stressMultiplier={stressMultiplier}
                  setStressMultiplier={setStressMultiplier}
                />
              )}
              {activeTab === 'map' && <LiveMap bins={bins} trucks={trucks} />}
              {activeTab === 'analytics' && <AnalyticsView bins={bins} />}
              {activeTab === 'alerts' && <AlertsView alerts={alerts} markAsRead={markAlertAsRead} />}
              {activeTab === 'ai' && <AIInsights bins={bins} alerts={alerts} />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
