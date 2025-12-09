import React, { useState } from 'react';
import { Gift, Lock, ArrowLeft } from 'lucide-react';
import { UserProfile, ViewState } from '../types';
import { REWARDS_CATALOG } from '../constants';
import { memberService } from '../services/memberService';

interface RewardsProps {
  user: UserProfile;
  refreshUser: () => void;
  setView: (view: ViewState) => void;
}

const Rewards: React.FC<RewardsProps> = ({ user, refreshUser, setView }) => {
  const [redeeming, setRedeeming] = useState<string | null>(null);

  const handleRedeem = async (rewardId: string, cost: number, name: string) => {
    if (user.points < cost) return;
    setRedeeming(rewardId);
    
    const success = await memberService.redeemReward(cost, `Redeemed ${name}`);
    if (success) {
      refreshUser();
      alert(`Successfully redeemed: ${name}`);
    } else {
      alert('Redemption failed');
    }
    setRedeeming(null);
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex items-center space-x-2">
        <button onClick={() => setView(ViewState.PROFILE)} className="p-2 -ml-2 text-gray-400 hover:text-gray-600">
           <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-display font-bold text-gray-900">Rewards Catalog</h2>
      </div>

      <div className="bg-brand-50 p-4 rounded-xl flex justify-between items-center border border-brand-100">
        <div>
          <p className="text-brand-600 text-sm font-medium">Available Balance</p>
          <p className="text-3xl font-bold text-brand-800">{user.points} <span className="text-sm font-normal">pts</span></p>
        </div>
        <div className="bg-white p-3 rounded-full text-brand-500 shadow-sm">
          <Gift size={24} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {REWARDS_CATALOG.map(reward => {
          const canRedeem = user.points >= reward.cost;
          return (
            <div key={reward.id} className={`bg-white p-4 rounded-xl border ${canRedeem ? 'border-gray-200' : 'border-gray-100 opacity-70'} shadow-sm flex justify-between items-center`}>
              <div className="flex-1 pr-4">
                <h3 className="font-bold text-gray-900">{reward.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{reward.description}</p>
                <div className="mt-2 inline-block bg-yellow-50 text-yellow-700 text-xs font-bold px-2 py-1 rounded-md border border-yellow-100">
                  {reward.cost} pts
                </div>
              </div>
              <button
                onClick={() => handleRedeem(reward.id, reward.cost, reward.name)}
                disabled={!canRedeem || redeeming === reward.id}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  canRedeem 
                    ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-md shadow-brand-100' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {redeeming === reward.id ? '...' : canRedeem ? 'Redeem' : <Lock size={16} />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Rewards;