import React, { useState } from 'react';
import { Notice } from '../../types';

interface PollNoticeCardProps {
    notice: Notice;
    priorityStyles: any;
}

const PollNoticeCard: React.FC<PollNoticeCardProps> = ({ notice, priorityStyles }) => {
    const [votedOption, setVotedOption] = useState<string | null>(null);
    const styles = priorityStyles[notice.priority];

    const handleVote = (optionId: string) => {
        if (!votedOption) {
            setVotedOption(optionId);
            // In a real app, you would also send this vote to the backend
        }
    };
    
    const poll = notice.poll!;
    const totalVotes = votedOption ? poll.totalVotes + 1 : poll.totalVotes;

    return (
        <div className={`p-4 rounded-lg border-l-4 ${styles.border} ${styles.bg}`}>
            <div className="flex justify-between items-start">
                <div>
                    <span className={`text-xs font-bold uppercase ${styles.text}`}>
                        {styles.label} - POLL
                    </span>
                    <h4 className="font-bold text-lg text-white mt-1">{poll.question}</h4>
                </div>
                <span className="text-xs text-gray-400 capitalize bg-gray-700 px-2 py-1 rounded-full">{notice.category}</span>
            </div>
            
            <div className="mt-4 space-y-2">
                {poll.options.map(option => {
                    const votes = option.votes + (votedOption === option.id ? 1 : 0);
                    const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;

                    return (
                        <div key={option.id}>
                            {!votedOption ? (
                                <button
                                    onClick={() => handleVote(option.id)}
                                    className="w-full text-left p-2 rounded-md bg-gray-700 hover:bg-gray-600 text-white transition-colors"
                                >
                                    {option.text}
                                </button>
                            ) : (
                                <div className="text-sm">
                                    <div className="flex justify-between mb-1">
                                        <span className={`font-semibold ${votedOption === option.id ? 'text-purple-300' : 'text-white'}`}>{option.text}</span>
                                        <span className="text-gray-400">{percentage}% ({votes} votes)</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                                        <div
                                            className="bg-purple-600 h-2.5 rounded-full transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="text-xs text-gray-500 mt-3">
                <span>Posted by {notice.postedBy} on {new Date(notice.postedAt).toLocaleDateString()}</span>
            </div>
        </div>
    );
};

export default PollNoticeCard;