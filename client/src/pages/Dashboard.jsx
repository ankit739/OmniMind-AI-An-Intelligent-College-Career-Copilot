import React from 'react';
import { BookOpen, Code, Mic, TrendingUp, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
          Overview <Sparkles className="text-cyan-400 w-8 h-8" />
        </h1>
        <p className="text-slate-400 text-lg">Your AI-powered college & career companion.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Study Sets Created" value="12" icon={<BookOpen />} trend="+2 this week" color="from-purple-500 to-pink-500" />
        <StatCard title="Code Analyses" value="47" icon={<Code />} trend="+15 this week" color="from-cyan-500 to-blue-500" />
        <StatCard title="Mock Interviews" value="3" icon={<Mic />} trend="Avg Score: 8.5/10" color="from-emerald-400 to-teal-500" />
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ActionCard 
            to="/study" 
            title="Generate Flashcards" 
            desc="Input a topic and let AI generate study material instantly."
            icon={<BookOpen className="w-8 h-8 text-purple-400" />} 
          />
          <ActionCard 
            to="/code" 
            title="Debug Code" 
            desc="Paste your assignment code for AI analysis and big-O evaluation."
            icon={<Code className="w-8 h-8 text-cyan-400" />} 
          />
          <ActionCard 
            to="/interview" 
            title="Practice Interview" 
            desc="Simulate a technical interview with our AI voice coach."
            icon={<Mic className="w-8 h-8 text-emerald-400" />} 
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend, color }) {
  return (
    <div className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group">
      <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${color} rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>
      <div className="flex justify-between items-start">
        <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
          {React.cloneElement(icon, { className: 'w-6 h-6 text-slate-300' })}
        </div>
        <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
          <TrendingUp size={14} /> {trend}
        </div>
      </div>
      <div>
        <h3 className="text-slate-400 text-sm font-medium">{title}</h3>
        <p className="text-3xl font-bold text-white mt-1">{value}</p>
      </div>
    </div>
  );
}

function ActionCard({ to, title, desc, icon }) {
  return (
    <Link to={to} className="glass-card p-6 flex items-start gap-4 hover:-translate-y-1 transition-transform cursor-pointer">
      <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-200 mb-1">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </Link>
  );
}
