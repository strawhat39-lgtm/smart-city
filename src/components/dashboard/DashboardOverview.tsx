import React from 'react';
import { Bin, Alert, Truck, ActivityEvent } from '@/src/types';
import { StatCard } from './StatCard';
import { Trash2, AlertTriangle, Truck as TruckIcon, Activity, BrainCircuit, Clock, Zap } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { motion, AnimatePresence } from 'motion/react';
import { CityHealthScore } from './CityHealthScore';
import { SimulationToggle } from './SimulationToggle';

interface DashboardOverviewProps {
  bins: Bin[];
  alerts: Alert[];
  trucks: Truck[];
  activities: ActivityEvent[];
  simulationMode: boolean;
  setSimulationMode: (val: boolean) => void;
}

export function DashboardOverview({ bins, alerts, trucks, activities, simulationMode, setSimulationMode }: DashboardOverviewProps) {
  const criticalBins = bins.filter(b => b.status === 'critical').length;
  const warningBins = bins.filter(b => b.status === 'warning').length;
  const activeTrucks = trucks.filter(t => t.status === 'active').length;
  
  const avgFillLevel = Math.round(bins.reduce((acc, bin) => acc + bin.fillLevel, 0) / bins.length);

  // Get top 3 bins predicted to overflow soonest
  const predictiveBins = [...bins]
    .filter(b => b.fillLevel < 100)
    .sort((a, b) => a.predictedOverflowHours - b.predictedOverflowHours)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <StatCard 
            title="Total Bins Monitored" 
            value={bins.length} 
            icon={Trash2} 
            color="blue"
          />
        </div>
        <div className="lg:col-span-3">
          <StatCard 
            title="Critical Overflow" 
            value={criticalBins} 
            icon={AlertTriangle} 
            color="red"
            trend="+2 since last hour"
            trendUp={false}
          />
        </div>
        <div className="lg:col-span-3">
          <StatCard 
            title="Active Trucks" 
            value={`${activeTrucks}/${trucks.length}`} 
            icon={TruckIcon} 
            color="green"
          />
        </div>
        <div className="lg:col-span-3">
          <CityHealthScore bins={bins} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-purple-400" />
                AI Predictive Overflow Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {predictiveBins.map((bin, i) => (
                  <motion.div 
                    key={bin.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 relative overflow-hidden"
                  >
                    <div className={`absolute top-0 right-0 w-24 h-24 blur-[40px] rounded-full ${bin.predictedOverflowHours < 5 ? 'bg-red-500/20' : 'bg-yellow-500/20'}`} />
                    <div className="flex justify-between items-start mb-4 relative z-10">
                      <div>
                        <h4 className="font-bold text-white">{bin.locationName}</h4>
                        <p className="text-xs text-white/50">ID: {bin.id}</p>
                      </div>
                      <Badge variant={bin.predictedOverflowHours < 5 ? 'destructive' : 'warning'}>
                        {bin.fillLevel}%
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm relative z-10">
                      <Clock className="w-4 h-4 text-purple-400" />
                      <span className="text-white/80">Est. Overflow:</span>
                      <span className={`font-bold ${bin.predictedOverflowHours < 15 ? 'text-red-400' : bin.predictedOverflowHours < 30 ? 'text-yellow-400' : 'text-green-400'}`}>
                        {bin.predictedOverflowHours < 1 ? 'Imminent' : `${bin.predictedOverflowHours} min`}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-400" />
                System Testing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SimulationToggle active={simulationMode} onToggle={setSimulationMode} />
            </CardContent>
          </Card>
        </div>

        <Card className="flex flex-col h-[600px] lg:col-span-4 relative overflow-hidden group">
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          <CardHeader className="relative z-20 bg-black/40 backdrop-blur-md border-b border-white/5">
            <CardTitle className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/40">Operation Logs</span>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-bold text-green-500/80 uppercase tracking-widest">Live Feed</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden relative pt-6">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent z-0" />
            <div className="absolute inset-0 overflow-y-auto p-6 pt-0 space-y-8 custom-scrollbar relative z-10">
              <AnimatePresence initial={false}>
                {activities.map((activity) => (
                  <motion.div 
                    key={activity.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-6 items-start relative"
                  >
                    <div className="relative z-20 mt-1.5 shrink-0">
                      {activity.type === 'critical' && <div className="w-4 h-4 rounded-full bg-red-500 border-4 border-[#0a0a0a] shadow-[0_0_12px_rgba(239,68,68,0.8)]" />}
                      {activity.type === 'warning' && <div className="w-4 h-4 rounded-full bg-yellow-500 border-4 border-[#0a0a0a] shadow-[0_0_12px_rgba(234,179,8,0.8)]" />}
                      {activity.type === 'info' && <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-[#0a0a0a] shadow-[0_0_12px_rgba(59,130,246,0.8)]" />}
                      {activity.type === 'success' && <div className="w-4 h-4 rounded-full bg-green-500 border-4 border-[#0a0a0a] shadow-[0_0_12px_rgba(34,197,94,0.8)]" />}
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.15em]">
                        {new Date(activity.timestamp).toLocaleTimeString([], { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </p>
                      <p className={`text-sm leading-relaxed ${activity.type === 'critical' ? 'text-red-200 font-medium' : 'text-white/80'}`}>
                        {activity.message}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-20" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
