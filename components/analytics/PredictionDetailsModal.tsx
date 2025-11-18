import React from 'react';
import { StudentPerformancePrediction } from '../../types';
import Icon from '../common/Icon';
import LineChart from './charts/LineChart';

interface PredictionDetailsModalProps {
  prediction: StudentPerformancePrediction;
}

const PredictionDetailsModal: React.FC<PredictionDetailsModalProps> = ({ prediction }) => {
    const { student, history, predictedScore, predictionFactors, recommendations, riskLevel } = prediction;
    
    const chartData = [
        ...history,
        { label: 'Prediction', score: predictedScore }
    ];

    const riskStyles = {
        high: 'bg-red-500/20 text-red-300 border-red-500',
        medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500',
        low: 'bg-green-500/20 text-green-300 border-green-500',
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <img src={student.user.profile.photoUrl} className="w-16 h-16 rounded-full" />
                <div className="flex-grow">
                    <h3 className="text-xl font-bold text-white">{student.user.profile.fullName}</h3>
                    <p className="text-sm text-gray-400">{student.className}-{student.sectionName}</p>
                </div>
                 <span className={`px-3 py-1 font-medium rounded-full text-sm border capitalize ${riskStyles[riskLevel]}`}>
                    {riskLevel} Risk
                </span>
            </div>

            <div className="bg-gray-700/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 text-white">Performance Trend & Prediction</h4>
                <div className="h-64">
                    <LineChart data={chartData} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-700/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-white flex items-center"><Icon name="alert-triangle" className="w-5 h-5 mr-2 text-yellow-400"/> Key Influencing Factors</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-300">
                        {predictionFactors.map((factor, i) => <li key={i}>{factor}</li>)}
                    </ul>
                </div>
                 <div className="bg-gray-700/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2 text-white flex items-center"><Icon name="check-circle" className="w-5 h-5 mr-2 text-green-400"/> AI-Powered Recommendations</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-300">
                         {recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PredictionDetailsModal;
