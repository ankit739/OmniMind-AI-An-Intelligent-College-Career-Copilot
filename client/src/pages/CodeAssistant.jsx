import React, { useState } from 'react';
import axios from 'axios';
import { Terminal, Cpu, Bug, Loader2 } from 'lucide-react';

export default function CodeAssistant({ apiKey }) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyzeCode = async () => {
    if (!code) return;
    setLoading(true);
    try {
      const res = await axios.post('/api/ai/generate', {
        topic: code,
        type: 'code',
        apiKey
      });
      setResult(res.data.data);
    } catch (error) {
      console.error(error);
      alert('Error analyzing code');
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto h-full flex flex-col">
      <div className="text-center space-y-4 mb-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          AI Code Assistant
        </h1>
        <p className="text-slate-400">Paste your code for instant complexity analysis and bug fixes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* Editor Side */}
        <div className="glass-panel flex flex-col overflow-hidden">
          <div className="bg-slate-900 px-4 py-2 flex items-center gap-2 border-b border-slate-800">
            <Terminal size={16} className="text-cyan-400" />
            <span className="text-sm font-mono text-slate-300">input.js</span>
          </div>
          <textarea
            className="flex-1 w-full bg-transparent text-slate-200 font-mono p-4 focus:outline-none resize-none"
            placeholder="// Paste your JavaScript/Python code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
          ></textarea>
          <div className="p-4 border-t border-slate-800 bg-slate-900/50">
            <button 
              className="btn-primary w-full"
              onClick={analyzeCode}
              disabled={loading || !code}
            >
              {loading ? <Loader2 className="animate-spin" /> : <Bug size={18} />}
              Analyze Code
            </button>
          </div>
        </div>

        {/* Results Side */}
        <div className="glass-panel overflow-y-auto p-6 space-y-6">
          {!result ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4 opacity-50">
              <Cpu size={48} />
              <p>Awaiting code input...</p>
            </div>
          ) : (
            <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
              <div>
                <h3 className="text-lg font-bold text-slate-200 mb-2 flex items-center gap-2">
                  <Cpu size={20} className="text-emerald-400" />
                  Analysis & Complexity
                </h3>
                <div className="p-4 bg-emerald-950/30 border border-emerald-900/50 rounded-xl">
                   <p className="text-emerald-400 font-mono mb-2">{result.complexity || "O(N) Time"}</p>
                   <p className="text-slate-300 text-sm leading-relaxed">{result.explanation}</p>
                </div>
              </div>
              
              {result.refactored_code && (
                <div>
                  <h3 className="text-lg font-bold text-slate-200 mb-2">Refactored Code</h3>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
                    <pre className="text-sm text-cyan-300 font-mono">
                      <code>{result.refactored_code}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
