import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { analyzeFeedback } from '../services/geminiService';

const salesData = [
  { day: 'Mon', sales: 1200 },
  { day: 'Tue', sales: 1500 },
  { day: 'Wed', sales: 1100 },
  { day: 'Thu', sales: 1800 },
  { day: 'Fri', sales: 2400 },
  { day: 'Sat', sales: 3000 },
  { day: 'Sun', sales: 2800 },
];

const mockFeedback = [
  "Love the mango bowl but the granola was stale.",
  "Staff is super friendly! Best yogurt in KL.",
  "Delivery took too long.",
  "Prices are a bit high for the portion.",
  "The new Croffle is amazing!"
];

const AdminDashboard: React.FC = () => {
  const [analysis, setAnalysis] = React.useState<string>('Click analyze to generate insights from feedback.');

  const handleAnalyze = async () => {
    setAnalysis("Analyzing...");
    const result = await analyzeFeedback(mockFeedback);
    setAnalysis(result);
  };

  return (
    <div className="p-4 space-y-8">
      <h2 className="text-2xl font-display font-bold text-gray-900">Manager Dashboard</h2>
      
      {/* Sales Overview */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-700 mb-4">Weekly Sales (RM)</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData}>
              <XAxis dataKey="day" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip cursor={{fill: '#f0f9ff'}} />
              <Bar dataKey="sales" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-xs uppercase font-bold">Pending Orders</p>
          <p className="text-3xl font-display font-bold text-brand-600 mt-1">12</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-xs uppercase font-bold">Total Members</p>
          <p className="text-3xl font-display font-bold text-brand-pink mt-1">1,240</p>
        </div>
      </div>

      {/* AI Feedback Analysis */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
         <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-700">Customer Sentiment AI</h3>
            <button onClick={handleAnalyze} className="text-xs bg-brand-50 text-brand-600 px-3 py-1 rounded-full font-bold">
              Analyze
            </button>
         </div>
         <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600 whitespace-pre-wrap">
            {analysis}
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;