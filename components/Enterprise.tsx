
import React, { useState } from 'react';
import { Briefcase, Send } from 'lucide-react';

const Enterprise: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="p-8 text-center space-y-4 flex flex-col items-center justify-center h-full">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
          <Send size={24} />
        </div>
        <h3 className="text-xl font-bold">Request Sent!</h3>
        <p className="text-gray-500">Our team will contact you within 24 hours.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-brand-600 font-bold text-sm"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-brand-600">
          <Briefcase size={20} />
          <span className="font-bold text-sm uppercase tracking-wide">Yoogoo For Business</span>
        </div>
        <h2 className="text-2xl font-display font-bold text-gray-900">Bulk Ordering</h2>
        <p className="text-sm text-gray-500">
          Perfect for office parties, events, or regular pantry stocking. 
          Get special rates for orders over 50 items.
        </p>
      </div>

      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
          <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
            <input required type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none bg-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none bg-white" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Pax</label>
          <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none">
            <option>20-50</option>
            <option>50-100</option>
            <option>100+</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Date (Optional)</label>
          <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none bg-white" />
        </div>

        <button 
          type="submit"
          className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-black transition-colors"
        >
          Submit Inquiry
        </button>
      </form>
    </div>
  );
};

export default Enterprise;
