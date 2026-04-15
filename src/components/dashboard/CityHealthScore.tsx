import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Activity } from 'lucide-react';

export function CityHealthScore({ bins }: { bins: { fillLevel: number }[] }) {
  const [score, setScore] = useState(100);

  useEffect(() => {
    // Calculate inverse of average fill level (100% full = 0 health)
    const avgFill = bins.length > 0 
      ? bins.reduce((acc, bin) => acc + bin.fillLevel, 0) / bins.length
      : 0;
    setScore(Math.max(0, Math.round(100 - avgFill)));
  }, [bins]);

  const getColor = (val: number) => {
    if (val >= 80) return '#22c55e'; // Green
    if (val >= 50) return '#eab308'; // Yellow
    return '#ef4444'; // Red
  };

  const color = getColor(score);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="h-full flex flex-col items-center justify-center relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <CardHeader className="w-full text-center pb-0 z-10">
        <CardTitle className="flex items-center justify-center gap-2 text-sm text-white/70">
          <Activity className="w-4 h-4" style={{ color }} />
          City Health Index
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center mt-4 z-10 w-full">
        <div className="relative w-32 h-32 flex items-center justify-center mx-auto">
          {/* Background Track */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="45" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/10" />
            <motion.circle
              cx="64" cy="64" r="45"
              stroke={color}
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ strokeLinecap: 'round', filter: `drop-shadow(0 0 8px ${color}80)` }}
            />
          </svg>
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            key={score}
            className="text-4xl font-bold font-mono tracking-tighter"
            style={{ color, textShadow: `0 0 15px ${color}60` }}
          >
            {score}
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
}
