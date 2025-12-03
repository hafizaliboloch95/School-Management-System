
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
        high: 'bg-red-500/20 text-red-300 border-red-500/50',
        medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
        low: 'bg-green-500/20 text-green-300 border-green-500/50',
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 bg-gray-800 p-4 rounded-lg border border-gray-700">
                <div className="relative">
                     <img src={student.user.profile.photoUrl} alt={student.user.profile.fullName} className="w-20 h-20 rounded-full border-2 border-gray-600" />
                     <span className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-2 border-gray-800 ${riskStyles[riskLevel].replace('bg-', 'bg-').replace('/20', '')} `}></span>
                </div>
                <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-white">{student.user.profile.fullName}</h3>
                    <p className="text-sm text-gray-400 flex items-center mt-1">
                        <Icon name="user" className="w-4 h-4 mr-1" />
                        {student.className}-{student.sectionName} | Roll No: {student.rollNumber}
                    </p>
                </div>
                 <div className={`px-4 py-2 font-bold rounded-full text-sm border capitalize text-center ${riskStyles[riskLevel]}`}>
                    {riskLevel} Risk Level
                </div>
            </div>

            {/* Chart Section */}
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700/50">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="font-semibold text-white">Performance Trend & Forecast</h4>
                    <div className="flex items-center space-x-4 text-xs">
                        <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span> Historical</span>
                        <span className="flex items-center"><span className="w-3 h-3 rounded-full bg-yellow-400 mr-2"></span> Predicted</span>
                    </div>
                </div>
                <div className="h-72 w-full">
                    <LineChart data={chartData} />
                </div>
            </div>

            {/* Details Split Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Influencing Factors */}
                <div className="bg-red-900/10 p-6 rounded-lg border border-red-900/30">
                    <h4 className="font-semibold mb-4 text-red-200 flex items-center border-b border-red-900/30 pb-2">
                        <Icon name="alert-triangle" className="w-5 h-5 mr-2 text-red-400"/> 
                        Key Influencing Factors
                    </h4>
                    <ul className="space-y-3">
                        {predictionFactors.map((factor, i) => (
                            <li key={i} className="flex items-start text-sm text-gray-300">
                                <span className="text-red-400 mr-2">•</span>
                                {factor}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Recommendations */}
                <div className="bg-green-900/10 p-6 rounded-lg border border-green-900/30">
                    <h4 className="font-semibold mb-4 text-green-200 flex items-center border-b border-green-900/30 pb-2">
                        <Icon name="check-circle" className="w-5 h-5 mr-2 text-green-400"/> 
                        AI Recommendations
                    </h4>
                    <ul className="space-y-3">
                         {recommendations.map((rec, i) => (
                            <li key={i} className="flex items-start text-sm text-gray-300">
                                <Icon name="check" className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0"/>
                                {rec}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default PredictionDetailsModal;
