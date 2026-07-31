import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { BrainCircuit, Code, Mic, BookOpen, Settings, LayoutDashboard } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import StudyStudio from './pages/StudyStudio';
import CodeAssistant from './pages/CodeAssistant';
import InterviewCoach from './pages/InterviewCoach';

function App() {

  return (
    <Router>
      <div className="flex h-screen bg-slate-950 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 glass-panel border-l-0 border-t-0 border-b-0 rounded-none flex flex-col z-10">
          <div className="p-6 flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20">
              <BrainCircuit className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              OmniMind AI
            </h1>
          </div>
          
          <nav className="flex-1 px-4 py-4 space-y-2">
            <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
            <NavItem to="/study" icon={<BookOpen size={20} />} label="Study Studio" />
            <NavItem to="/code" icon={<Code size={20} />} label="Code Assistant" />
            <NavItem to="/interview" icon={<Mic size={20} />} label="Mock Interview" />
          </nav>

          <div className="p-4 border-t border-slate-800">
            <div className="glass-card p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Settings size={16} />
                <span>AI Engine</span>
              </div>
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col relative overflow-y-auto">
          <header className="h-16 border-b border-slate-800/50 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-8">
            <div className="text-slate-400 text-sm">Welcome back, Student</div>
            <div className="flex items-center gap-4">
               {/* API Key moved to backend .env */}
            </div>
          </header>
          
          <main className="p-8 max-w-7xl mx-auto w-full flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/study" element={<StudyStudio />} />
              <Route path="/code" element={<CodeAssistant />} />
              <Route path="/interview" element={<InterviewCoach />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

// Custom NavItem Component
function NavItem({ to, icon, label }) {
  return (
    <Link to={to} className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-xl transition-all group">
      <span className="group-hover:text-cyan-400 transition-colors">{icon}</span>
      <span className="font-medium">{label}</span>
    </Link>
  );
}

export default App;
