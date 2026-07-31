import React, { useState } from 'react';
import axios from 'axios';
import { Bot, Loader2, Save } from 'lucide-react';

export default function StudyStudio({ apiKey }) {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [flashcards, setFlashcards] = useState(null);

  const generateCards = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const res = await axios.post('/api/ai/generate', {
        topic,
        type: 'flashcards',
        apiKey
      });
      setFlashcards(res.data.data);
    } catch (error) {
      console.error(error);
      alert('Error generating flashcards');
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          AI Study Studio
        </h1>
        <p className="text-slate-400">Generate instant flashcards and study materials from any topic.</p>
      </div>

      <div className="glass-panel p-6 flex gap-4">
        <input 
          type="text" 
          placeholder="Enter a topic (e.g., Quantum Computing, React Hooks)..."
          className="input-field flex-1 text-lg py-3"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && generateCards()}
        />
        <button 
          onClick={generateCards}
          disabled={loading || !topic}
          className="btn-primary px-8"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Bot />}
          Generate
        </button>
      </div>

      {flashcards && Array.isArray(flashcards) && (
        <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
          <div className="flex justify-between items-center">
             <h2 className="text-xl font-bold">Generated Flashcards</h2>
             <button className="btn-secondary text-sm"><Save size={16} /> Save to DB</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {flashcards.map((card, idx) => (
              <div key={idx} className="glass-card group perspective-1000 h-64">
                <div className="relative w-full h-full transition-transform duration-500 transform-style-3d group-hover:rotate-y-180">
                  {/* Front */}
                  <div className="absolute w-full h-full backface-hidden p-6 flex items-center justify-center text-center bg-slate-800/80 border border-slate-700 rounded-xl">
                    <p className="text-xl font-medium text-slate-200">{card.question}</p>
                    <div className="absolute bottom-4 text-xs text-slate-500">Hover to reveal</div>
                  </div>
                  {/* Back */}
                  <div className="absolute w-full h-full backface-hidden p-6 flex items-center justify-center text-center bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-xl rotate-y-180">
                    <p className="text-lg text-slate-100">{card.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
