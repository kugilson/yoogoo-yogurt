import React, { useEffect, useState } from 'react';
import { ArrowLeft, History as HistoryIcon, ShoppingBag, Plus, Minus } from 'lucide-react';
import { ViewState, PointTransaction, Order } from '../types';
import { memberService } from '../services/memberService';

interface HistoryProps {
  setView: (view: ViewState) => void;
}

const History: React.FC<HistoryProps> = ({ setView }) => {
  const [activeTab, setActiveTab] = useState<'points' | 'orders'>('orders');
  const [pointsHistory, setPointsHistory] = useState<PointTransaction[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const [pts, ords] = await Promise.all([
        memberService.getPointsHistory(),
        memberService.getOrders()
      ]);
      setPointsHistory(pts);
      setOrders(ords);
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex items-center space-x-2">
        <button onClick={() => setView(ViewState.PROFILE)} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
           <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-display font-bold text-gray-900">Activity History</h2>
      </div>

      <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl">
        <button 
          onClick={() => setActiveTab('orders')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'orders' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
        >
          My Orders
        </button>
        <button 
          onClick={() => setActiveTab('points')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'points' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
        >
          Points History
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-400">Loading records...</div>
      ) : (
        <div className="space-y-4">
          {activeTab === 'orders' ? (
             orders.length === 0 ? <p className="text-center text-gray-500">No orders yet.</p> :
             orders.map(order => (
               <div key={order.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                 <div className="flex justify-between items-start mb-2">
                   <div>
                     <span className="font-bold text-gray-900 block">{order.id}</span>
                     <span className="text-xs text-gray-500">{order.date}</span>
                   </div>
                   <span className={`px-2 py-1 rounded-md text-xs font-bold ${order.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                     {order.status}
                   </span>
                 </div>
                 <div className="flex justify-between items-end border-t border-gray-50 pt-3 mt-2">
                   <div className="flex items-center text-xs text-brand-600 font-bold">
                     <Plus size={12} className="mr-1" />
                     {order.pointsEarned} pts
                   </div>
                   <div className="text-right">
                     <span className="text-lg font-bold text-gray-900">RM {order.total.toFixed(2)}</span>
                   </div>
                 </div>
               </div>
             ))
          ) : (
            pointsHistory.map(tx => (
              <div key={tx.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${tx.type === 'EARN' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {tx.type === 'EARN' ? <Plus size={16} /> : <Minus size={16} />}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{tx.description}</p>
                    <p className="text-xs text-gray-500">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default History;