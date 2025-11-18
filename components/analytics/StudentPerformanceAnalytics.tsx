import React, { useState, useEffect, useMemo } from 'react';
import * as analyticsService from '../../services/analyticsService';
import { StudentPerformancePrediction } from '../../types';
import Button from '../common/Button';
import Modal from '../common/Modal';
import PredictionDetailsModal from './PredictionDetailsModal';

const StudentPerformanceAnalytics: React.FC = () => {
    const [predictions, setPredictions] = useState<StudentPerformancePrediction[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedPrediction, setSelectedPrediction] = useState<StudentPerformancePrediction | null>(null);
    const [filter, setFilter] = useState('all');
    const [sort, setSort] = useState('riskLevel');

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await analyticsService.getStudentPerformancePredictions();
            setPredictions(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const filteredAndSortedData = useMemo(() => {
        let data = [...predictions];
        if (filter !== 'all') {
            data = data.filter(p => p.riskLevel === filter);
        }

        const riskOrder = { high: 0, medium: 1, low: 2 };
        data.sort((a, b) => {
            switch (sort) {
                case 'predictedScore':
                    return a.predictedScore - b.predictedScore;
                case 'name':
                    return a.student.user.profile.fullName.localeCompare(b.student.user.profile.fullName);
                case 'riskLevel':
                default:
                    return riskOrder[a.riskLevel] - riskOrder[b.riskLevel];
            }
        });
        return data;
    }, [predictions, filter, sort]);
    
    const riskStyles = {
        high: 'bg-red-500/20 text-red-300 border-red-500',
        medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500',
        low: 'bg-green-500/20 text-green-300 border-green-500',
    };

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Student Performance Prediction</h2>
            
            <div className="bg-gray-700/50 p-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                    <label className="text-sm">Filter by Risk:</label>
                    <select value={filter} onChange={e => setFilter(e.target.value)} className="p-1 bg-gray-700 border border-gray-600 rounded-md text-sm">
                        <option value="all">All</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>
                 <div className="flex items-center space-x-2">
                    <label className="text-sm">Sort by:</label>
                    <select value={sort} onChange={e => setSort(e.target.value)} className="p-1 bg-gray-700 border border-gray-600 rounded-md text-sm">
                        <option value="riskLevel">Risk Level</option>
                        <option value="predictedScore">Predicted Score</option>
                        <option value="name">Name</option>
                    </select>
                </div>
            </div>

            <div className="bg-gray-800 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-700 hidden md:table-header-group">
                             <tr>
                                <th className="p-4">Student</th>
                                <th className="p-4 text-center">Current Avg.</th>
                                <th className="p-4 text-center">Predicted Score</th>
                                <th className="p-4 text-center">Risk Level</th>
                                <th className="p-4">Key Factors</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                         <tbody className="divide-y divide-gray-700">
                            {isLoading && Array.from({length: 5}).map((_, i) => (
                                <tr key={i} className="animate-pulse"><td colSpan={6} className="p-6"><div className="h-4 bg-gray-600 rounded"></div></td></tr>
                            ))}
                            {!isLoading && filteredAndSortedData.map(p => (
                                <tr key={p.student.studentId} className="block md:table-row hover:bg-gray-700/50">
                                    <td className="p-4 flex items-center space-x-3 md:table-cell">
                                        <img src={p.student.user.profile.photoUrl} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="font-semibold text-white">{p.student.user.profile.fullName}</p>
                                            <p className="text-xs text-gray-400">{p.student.className}-{p.student.sectionName}</p>
                                        </div>
                                    </td>
                                    <td className="p-4 text-center text-lg font-semibold block md:table-cell" data-label="Current Avg.">{p.currentAverage}%</td>
                                    <td className="p-4 text-center text-lg font-bold text-purple-300 block md:table-cell" data-label="Predicted Score">{p.predictedScore}%</td>
                                    <td className="p-4 text-center block md:table-cell" data-label="Risk Level">
                                        <span className={`px-2 py-1 font-medium rounded-full text-xs border capitalize ${riskStyles[p.riskLevel]}`}>
                                            {p.riskLevel}
                                        </span>
                                    </td>
                                    <td className="p-4 text-xs max-w-xs block md:table-cell" data-label="Key Factors">{p.predictionFactors.join(', ')}</td>
                                    <td className="p-4 block md:table-cell">
                                        <Button size="sm" variant="secondary" className="w-full md:w-auto" onClick={() => setSelectedPrediction(p)}>
                                            View Details
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                         </tbody>
                    </table>
                </div>
            </div>

            <Modal isOpen={!!selectedPrediction} onClose={() => setSelectedPrediction(null)} title="Student Performance Analysis" size="xl">
                {selectedPrediction && <PredictionDetailsModal prediction={selectedPrediction} />}
            </Modal>
             <style>{`
                @media (max-width: 767px) {
                    tbody tr[class*="block"] {
                        padding-bottom: 1rem;
                    }
                    td[data-label]::before {
                        content: attr(data-label);
                        font-weight: bold;
                        display: block;
                        margin-bottom: 0.25rem;
                        color: #9ca3af;
                        font-size: 0.75rem;
                        text-transform: uppercase;
                    }
                }
            `}</style>
        </div>
    );
};

export default StudentPerformanceAnalytics;
