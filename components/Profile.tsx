
import React, { useState } from 'react';
import { Award, ChevronRight, Gift, LogOut, Clock, Settings, User } from 'lucide-react';
import { UserProfile, ViewState } from '../types';
import { TIER_CONFIG } from '../constants';
import { memberService } from '../services/memberService';
import { useLanguage } from '../contexts/LanguageContext';

interface ProfileProps {
  user: UserProfile;
  setView: (view: ViewState) => void;
  onLogout: () => void;
  updateUser: (data: Partial<UserProfile>) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, setView, onLogout, updateUser }) => {
  const { t } = useLanguage();
  const tierInfo = TIER_CONFIG[user.tier];
  
  // Calculate Progress
  let nextTier = '';
  let pointsToNext = 0;
  let progress = 100;

  if (user.tier === 'Regular') {
    nextTier = 'Silver';
    pointsToNext = TIER_CONFIG.Silver.minPoints - user.points;
    progress = (user.points / TIER_CONFIG.Silver.minPoints) * 100;
  } else if (user.tier === 'Silver') {
    nextTier = 'Gold';
    pointsToNext = TIER_CONFIG.Gold.minPoints - user.points;
    progress = ((user.points - 1000) / 1000) * 100;
  } else if (user.tier === 'Gold') {
    nextTier = 'Platinum';
    pointsToNext = TIER_CONFIG.Platinum.minPoints - user.points;
    progress = ((user.points - 2000) / 3000) * 100;
  }

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);

  const handleUpdateProfile = async () => {
    await memberService.updateProfile({ name: editName });
    updateUser({ name: editName });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className={`bg-gradient-to-br from-brand-700 to-brand-900 text-white p-6 rounded-b-3xl shadow-xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-3">
               <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30 text-xl font-bold">
                 {user.name.charAt(0)}
               </div>
               <div>
                  {isEditing ? (
                    <div className="flex space-x-2">
                       <input 
                        value={editName} 
                        onChange={(e) => setEditName(e.target.value)}
                        className="text-gray-900 px-2 py-1 rounded text-sm w-32"
                       />
                       <button onClick={handleUpdateProfile} className="text-xs bg-brand-500 px-2 rounded">Save</button>
                    </div>
                  ) : (
                    <h2 className="text-2xl font-bold font-display">{user.name}</h2>
                  )}
                  <p className="text-brand-100 text-sm">ID: {user.id}</p>
               </div>
            </div>
            <button onClick={() => setIsEditing(!isEditing)} className="text-brand-200 hover:text-white">
               <Settings size={20} />
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
             <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-brand-100">Current Tier</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${tierInfo.color.replace('bg-', 'bg-opacity-20 text-white border border-white/30')}`}>
                  {user.tier}
                </span>
             </div>
             <div className="flex items-end space-x-1 mb-2">
                <span className="text-4xl font-bold">{user.points}</span>
                <span className="text-brand-200 pb-1">{t('profile.points')}</span>
             </div>
             
             {user.tier !== 'Platinum' && (
               <>
                 <div className="h-1.5 bg-black/20 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-brand-400" style={{ width: `${Math.max(5, progress)}%` }}></div>
                 </div>
                 <p className="text-xs text-brand-200">
                    {pointsToNext} {t('profile.next_tier')} {nextTier}
                 </p>
               </>
             )}
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4 pb-20">
        
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
           <button 
             onClick={() => setView(ViewState.REWARDS)}
             className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center space-y-2 hover:bg-brand-50 transition-colors"
           >
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                 <Gift size={20} />
              </div>
              <span className="font-bold text-gray-800 text-sm">{t('profile.rewards')}</span>
           </button>
           <button 
             onClick={() => setView(ViewState.HISTORY)}
             className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center space-y-2 hover:bg-brand-50 transition-colors"
           >
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                 <Clock size={20} />
              </div>
              <span className="font-bold text-gray-800 text-sm">{t('profile.history')}</span>
           </button>
        </div>

        {/* Benefits Card */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-2">
            <Award className="text-brand-500" size={20} />
            <h3 className="font-bold text-gray-900">{t('profile.privileges')}</h3>
          </div>
          <ul className="space-y-3">
             {tierInfo.benefits.map((benefit, i) => (
               <li key={i} className="flex items-center text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-400 mr-3"></div>
                  {benefit}
               </li>
             ))}
          </ul>
        </div>

        {/* Account Settings List */}
        <div className="space-y-2">
           <h3 className="font-bold text-gray-900 ml-1">{t('profile.account')}</h3>
           <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <button className="w-full p-4 flex justify-between items-center hover:bg-gray-50 border-b border-gray-50">
                 <div className="flex items-center space-x-3 text-gray-700">
                    <User size={18} />
                    <span className="text-sm font-medium">{t('profile.details')}</span>
                 </div>
                 <ChevronRight size={16} className="text-gray-400" />
              </button>
              <button className="w-full p-4 flex justify-between items-center hover:bg-gray-50 border-b border-gray-50">
                 <div className="flex items-center space-x-3 text-gray-700">
                    <Settings size={18} />
                    <span className="text-sm font-medium">{t('profile.preferences')}</span>
                 </div>
                 <ChevronRight size={16} className="text-gray-400" />
              </button>
              <button onClick={onLogout} className="w-full p-4 flex justify-between items-center hover:bg-red-50 text-red-600 transition-colors">
                 <div className="flex items-center space-x-3">
                    <LogOut size={18} />
                    <span className="text-sm font-medium">{t('profile.sign_out')}</span>
                 </div>
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
