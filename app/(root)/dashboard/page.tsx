'use client';

import { motion } from 'framer-motion';
import { useUser } from '@clerk/nextjs';
import MeetingTypeList from '@/components/MeetingTypeList';
import { Video, Sparkles, Activity, BarChart, TrendingUp, MessageSquare } from 'lucide-react';

const Home = () => {
  const now = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const dateTime = new Date(now);
  const time = dateTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const date = (new Intl.DateTimeFormat('en-IN', { dateStyle: 'full' })).format(dateTime);

  const { user } = useUser();

  const statCards = [
    { label: 'Total Meetings', value: '250+', change: '+10%', icon: Video, color: 'text-emerald-400' },
    { label: 'AI Insights', value: '1,800+', change: '+10%', icon: Sparkles, color: 'text-emerald-400' },
    { label: 'Engagement', value: '87%', change: '-10%', icon: Activity, color: 'text-red-400', isNegative: true },
    { label: 'Analytics', value: '94%', change: '+10%', icon: BarChart, color: 'text-emerald-400' },
  ];

  return (
    <section className="flex size-full flex-col gap-6 text-white pb-10">

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Welcome, {user?.firstName || 'User'}
          </h1>
          <p className="text-slate-400 font-medium mt-1">{date} • {time}</p>
        </div>
      </motion.div>

      {/* Action Buttons (MeetingTypeList) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <MeetingTypeList />
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Left Column (Stats + Chart + Recent) */}
        <div className="xl:col-span-2 flex flex-col gap-6">

          {/* Top Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statCards.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-5 backdrop-blur-xl transition-all hover:bg-slate-900/60 hover:border-emerald-500/30 group"
              >
                <div className="absolute -right-4 -top-4 size-24 rounded-full bg-emerald-500/5 blur-2xl transition-all group-hover:bg-emerald-500/10" />
                <div className="flex items-center gap-2 mb-4">
                  <stat.icon className={`size-5 ${stat.color}`} />
                </div>
                <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <div className="flex items-end gap-3 mt-1">
                  <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                  <span className={`text-xs font-bold mb-1 ${stat.isNegative ? 'text-red-400' : 'text-emerald-400'}`}>
                    {stat.change}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Meeting Activity Chart (Mock) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl relative overflow-hidden min-h-[300px] flex flex-col"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h2 className="text-lg font-bold text-white">Meeting Activity</h2>
              <div className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">This Year</div>
            </div>
            {/* Visual mock of a chart */}
            <div className="flex-1 w-full relative h-[200px] flex items-end gap-2 z-10">
              {[40, 70, 45, 90, 60, 100, 40, 65, 45, 80].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-emerald-500/20 to-emerald-400/50 rounded-t-sm relative group overflow-hidden" style={{ height: `${h}%` }}>
                  <div className="absolute inset-x-0 bottom-0 top-0 bg-emerald-400 opacity-0 group-hover:opacity-20 transition-opacity" />
                  <div className="absolute top-0 inset-x-0 h-1 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                </div>
              ))}
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {[0, 1, 2, 3, 4].map(i => (
                  <div key={i} className="w-full border-b border-white/5 h-0" />
                ))}
              </div>
            </div>
            <div className="flex justify-between mt-4 text-xs font-medium text-slate-500 z-10 px-2 sm:px-6">
              <span className="hidden sm:inline">May</span>
              <span>Jun</span>
              <span className="hidden sm:inline">Jul</span>
              <span>Aug</span>
              <span className="hidden sm:inline">Sep</span>
              <span>Oct</span>
              <span className="hidden sm:inline">Nov</span>
              <span>Dec</span>
            </div>
          </motion.div>

        </div>

        {/* Right Column (Sentiment + Insights) */}
        <div className="flex flex-col gap-6">

          {/* Overall Sentiment */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl"
          >
            <h2 className="text-lg font-bold text-white mb-1">Overall Sentiment</h2>
            <p className="text-sm font-medium text-slate-400 mb-6">Meeting mood analysis</p>

            <div className="flex items-center gap-6">
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-emerald-400" /> <span className="text-slate-300">Positive</span></div>
                  <span className="font-bold">70%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-emerald-600" /> <span className="text-slate-300">Neutral</span></div>
                  <span className="font-bold">20%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2"><div className="size-2 rounded-full border border-emerald-800 bg-transparent" /> <span className="text-slate-300">Negative</span></div>
                  <span className="font-bold">10%</span>
                </div>
              </div>
              <div className="relative size-24 flex items-center justify-center">
                {/* SVG Donut Chart Mock */}
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#022c22" strokeWidth="20" /> {/* Negative */}
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#059669" strokeWidth="20" strokeDasharray="251.2" strokeDashoffset="175.8" /> {/* Neutral */}
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#34d399" strokeWidth="20" strokeDasharray="251.2" strokeDashoffset="75.3" /> {/* Positive */}
                </svg>
                {/* Glow behind chart */}
                <div className="absolute inset-0 blur-xl bg-emerald-500/10 rounded-full scale-75 pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* AI Insights Recommendations */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl flex-1"
          >
            <h2 className="text-lg font-bold text-white mb-1">AI Insights</h2>
            <p className="text-sm font-medium text-slate-400 mb-6">Smart Recommendations</p>

            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-colors hover:bg-emerald-500/10 cursor-pointer">
                <h4 className="font-bold text-emerald-400 text-sm flex items-center gap-2 mb-1">
                  <TrendingUp className="size-4" /> Meeting Efficiency Up 23%
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">Your average meeting duration decreased while maintaining high engagement.</p>
              </div>

              <div className="rounded-2xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10 cursor-pointer">
                <h4 className="font-bold text-white text-sm flex items-center gap-2 mb-1">
                  <MessageSquare className="size-4 text-emerald-500" /> 5 High-Priority Action Items
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">Detected outstanding tasks assigned to you from recent syncs.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
