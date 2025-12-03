
import React, { useState, useEffect } from 'react';
import * as gamificationService from '../../services/gamificationService';
import { GamificationData } from '../../types';
import Icon from '../common/Icon';

const GamificationDashboard: React.FC = () => {
    const [data, setData] = useState<GamificationData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            // In a real app, you'd pass the current user's ID
            const result = await gamificationService.getGamificationData('current-user');
            setData(result);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const handleCompleteChallenge = (challengeId: string) => {
        if (!data) return;
        const challenge = data.challenges.find(c => c.id === challengeId);
        if (!challenge) return;

        setData(prev => {
            if (!prev) return null;
            return {
                ...prev,
                profile: {
                    ...prev.profile,
                    points: prev.profile.points + challenge.points,
                    xp: prev.profile.xp + challenge.points
                },
                challenges: prev.challenges.map(c => 
                    c.id === challengeId ? { ...c, isCompleted: true } : c
                )
            };
        });
    };

    if (isLoading || !data) {
        return <div className="text-center p-10">Loading Gamification Dashboard...</div>;
    }

    const { profile, badges, leaderboard, challenges } = data;

    return (
        <div className="space-y-6">
             <style>{`
                @keyframes pop-in {
                    0% { opacity: 0; transform: scale(0); }
                    60% { transform: scale(1.2); }
                    100% { opacity: 1; transform: scale(1); }
                }
                .animate-pop-in {
                    animation: pop-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                }
            `}</style>
            <h1 className="text-3xl font-bold">Your Learning Journey</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Profile & Leaderboard */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Profile Card */}
                    <div className="bg-gray-800 p-6 rounded-lg text-center">
                        <img src="https://i.pravatar.cc/150?u=current-user" alt="You" className="w-24 h-24 rounded-full mx-auto border-4 border-purple-500" />
                        <h2 className="text-2xl font-bold mt-4">Level {profile.level}</h2>
                        <div className="w-full bg-gray-700 rounded-full h-4 my-2">
                            <div className="bg-purple-600 h-4 rounded-full" style={{ width: `${(profile.xp / profile.xpForNextLevel) * 100}%` }}></div>
                        </div>
                        <p className="text-sm text-gray-400">{profile.xp} / {profile.xpForNextLevel} XP</p>
                        <p className="mt-4 text-lg font-semibold text-yellow-400">{profile.points.toLocaleString()} Points</p>
                    </div>

                    {/* Leaderboard */}
                    <div className="bg-gray-800 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold mb-3 flex items-center"><Icon name="trophy" className="w-5 h-5 mr-2 text-yellow-400"/> Class Leaderboard</h3>
                        <ul className="space-y-2">
                            {leaderboard.map(entry => (
                                <li key={entry.rank} className={`flex items-center p-2 rounded-md ${entry.isCurrentUser ? 'bg-purple-600/30' : ''}`}>
                                    <span className="font-bold w-6">{entry.rank}</span>
                                    <img src={entry.studentPhoto} alt={entry.studentName} className="w-8 h-8 rounded-full mx-2" />
                                    <span className="flex-grow text-sm">{entry.studentName}</span>
                                    <span className="font-semibold text-yellow-400">{entry.points.toLocaleString()}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right Column: Achievements & Challenges */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Achievements */}
                    <div className="bg-gray-800 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4 flex items-center"><Icon name="shield-check" className="w-5 h-5 mr-2 text-green-400" /> Achievements & Badges</h3>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                            {badges.map(badge => (
                                <div key={badge.id} className="text-center group" title={`${badge.name}: ${badge.description}`}>
                                    <div className={`p-3 rounded-full inline-block transition-all duration-300 ${badge.isEarned ? 'bg-yellow-500/20' : 'grayscale opacity-40'}`}>
                                        <Icon name={badge.icon} className={`w-10 h-10 ${badge.isEarned ? 'text-yellow-400' : 'text-gray-500'}`} />
                                    </div>
                                    <p className="text-xs mt-1 truncate">{badge.name}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Challenges */}
                    <div className="bg-gray-800 p-6 rounded-lg">
                         <h3 className="text-lg font-semibold mb-4 flex items-center"><Icon name="star" className="w-5 h-5 mr-2 text-purple-400" /> Active Challenges</h3>
                         <div className="space-y-3">
                            {challenges.map(challenge => (
                                <div key={challenge.id} className="bg-gray-700/50 p-3 rounded-md flex items-center justify-between">
                                    <div>
                                        <h4 className="font-semibold">{challenge.title}</h4>
                                        <p className="text-xs text-gray-400">{challenge.description}</p>
                                    </div>
                                    {challenge.isCompleted ? (
                                        <span className="flex items-center text-green-400 text-sm font-semibold animate-pop-in">
                                            <Icon name="check-circle" className="w-5 h-5 mr-1" /> Completed
                                        </span>
                                    ) : (
                                        <button 
                                            onClick={() => handleCompleteChallenge(challenge.id)}
                                            className="bg-purple-600 text-white px-3 py-1 text-sm rounded-md hover:bg-purple-700 active:scale-95 transition-transform"
                                        >
                                            + {challenge.points} XP
                                        </button>
                                    )}
                                </div>
                            ))}
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GamificationDashboard;
