
import React, { useState } from 'react';
import { Sparkles, Cloud, Sun, CloudRain } from 'lucide-react';
import { getYogurtRecommendation } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [mood, setMood] = useState('');
  const [dietary, setDietary] = useState('None');
  const [weather, setWeather] = useState('Sunny');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (!mood) return;
    setLoading(true);
    const result = await getYogurtRecommendation(mood, dietary, weather);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <div className="p-4 space-y-6">
      <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Sparkles className="text-yellow-300 animate-pulse" />
          <h2 className="text-xl font-bold font-display">Smart Barista</h2>
        </div>
        <p className="text-brand-100 text-sm">
          Tell me how you feel, and I'll create the perfect yogurt bowl for you.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">How are you feeling?</label>
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="e.g. Tired, Excited, Hungry..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Dietary Preference</label>
          <select 
            value={dietary}
            onChange={(e) => setDietary(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
          >
            <option value="None">None</option>
            <option value="Low Calorie">Low Calorie</option>
            <option value="Nut Free">Nut Free</option>
            <option value="Extra Protein">Extra Protein</option>
          </select>
        </div>

         <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Weather Context</label>
          <div className="flex space-x-2">
            {[
              { label: 'Sunny', icon: Sun },
              { label: 'Cloudy', icon: Cloud },
              { label: 'Rainy', icon: CloudRain }
            ].map((w) => (
              <button
                key={w.label}
                onClick={() => setWeather(w.label)}
                className={`flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                  weather === w.label 
                    ? 'border-brand-500 bg-brand-50 text-brand-600 bg-white' 
                    : 'border-gray-200 text-gray-500 bg-white'
                }`}
              >
                <w.icon size={20} className="mb-1" />
                <span className="text-xs">{w.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAskAI}
          disabled={loading || !mood}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
            loading || !mood ? 'bg-gray-300 cursor-not-allowed' : 'bg-brand-pink hover:bg-pink-600 shadow-pink-500/30'
          }`}
        >
          {loading ? 'Thinking...' : 'Get Recommendation'}
        </button>
      </div>

      {recommendation && (
        <div className="mt-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm animate-fade-in">
          <h3 className="font-bold text-lg text-gray-900 mb-2">I recommend:</h3>
          <div className="text-gray-700 whitespace-pre-wrap font-medium leading-relaxed">
            {recommendation}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
