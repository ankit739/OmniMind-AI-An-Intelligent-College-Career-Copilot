import React, { useState } from 'react';
import { Mic, MicOff, PlayCircle, Loader2 } from 'lucide-react';

export default function InterviewCoach({ apiKey }) {
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Mock finishing after 3 seconds
      setTimeout(() => {
        setIsRecording(false);
        setFeedback({
          score: 8.5,
          strengths: "Good technical knowledge of closures and solid eye contact.",
          improvements: "Could be more concise. Try using the STAR method for behavioral questions."
        });
      }, 3000);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
          AI Mock Interview
        </h1>
        <p className="text-slate-400">Practice your technical interviews with a real-time AI coach.</p>
      </div>

      <div className="glass-panel p-8 text-center space-y-8 relative overflow-hidden">
        {/* Animated Background Pulse when recording */}
        {isRecording && (
          <div className="absolute inset-0 bg-emerald-500/10 animate-pulse pointer-events-none"></div>
        )}

        <div className="space-y-4">
          <p className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Current Question</p>
          <p className="text-2xl font-medium text-slate-100">
            "Can you explain the difference between REST and GraphQL, and when you would choose one over the other?"
          </p>
        </div>

        <div className="pt-8 flex justify-center">
          <button 
            onClick={toggleRecording}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
              isRecording 
                ? 'bg-red-500/20 text-red-400 shadow-red-500/20 hover:bg-red-500/30 animate-pulse' 
                : 'bg-emerald-500/20 text-emerald-400 shadow-emerald-500/20 hover:bg-emerald-500/30 hover:scale-105'
            }`}
          >
            {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
          </button>
        </div>
        <p className="text-slate-500 text-sm">
          {isRecording ? 'Listening... Click to stop.' : 'Click microphone to start answering'}
        </p>
      </div>

      {feedback && (
        <div className="glass-card p-6 animate-[fadeIn_0.5s_ease-out] space-y-4 border-emerald-500/30">
          <h3 className="text-xl font-bold flex items-center gap-2 text-slate-200">
            <PlayCircle className="text-emerald-400" /> Interview Feedback
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-slate-900/50 p-4 rounded-xl text-center">
                <p className="text-sm text-slate-400 mb-1">Overall Score</p>
                <p className="text-4xl font-bold text-emerald-400">{feedback.score}<span className="text-lg text-slate-500">/10</span></p>
             </div>
             <div className="md:col-span-2 space-y-3">
                <div className="bg-emerald-950/20 p-3 rounded-lg border border-emerald-900/30">
                  <p className="text-sm font-bold text-emerald-400 mb-1">Strengths</p>
                  <p className="text-slate-300 text-sm">{feedback.strengths}</p>
                </div>
                <div className="bg-amber-950/20 p-3 rounded-lg border border-amber-900/30">
                  <p className="text-sm font-bold text-amber-400 mb-1">To Improve</p>
                  <p className="text-slate-300 text-sm">{feedback.improvements}</p>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
