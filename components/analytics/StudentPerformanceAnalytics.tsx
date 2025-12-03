
import React, { useState, useEffect, useMemo, useRef } from 'react';
import * as analyticsService from '../../services/analyticsService';
import { StudentPerformancePrediction } from '../../types';
import Button from '../common/Button';
import Modal from '../common/Modal';
import PredictionDetailsModal from './PredictionDetailsModal';
import Icon from '../common/Icon';
import { useToast } from '../common/Toast';
import ScheduleReportModal from './ScheduleReportModal';

const StudentPerformanceAnalytics: React.FC = () => {
    const [predictions, setPredictions] = useState<StudentPerformancePrediction[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedPrediction, setSelectedPrediction] = useState<StudentPerformancePrediction | null>(null);
    const [filter, setFilter] = useState('all');
    const [sort, setSort] = useState('riskLevel');
    
    // Export States
    const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    
    const exportMenuRef = useRef<HTMLDivElement>(null);
    const { showToast, ToastComponent } = useToast();

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const data = await analyticsService.getStudentPerformancePredictions();
            setPredictions(data);
            setIsLoading(false);
        };
        fetchData();

        const handleClickOutside = (event: MouseEvent) => {
            if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
                setIsExportMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);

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

    const highRiskCount = predictions.filter(p => p.riskLevel === 'high').length;
    
    // Export Handlers
    const handleExportCSV = () => {
        setIsExporting(true);
        setIsExportMenuOpen(false);
        
        try {
            const headers = ['Student Name', 'Admission No', 'Class', 'Current Average', 'Predicted Score', 'Risk Level', 'Key Factors'];
            const rows = filteredAndSortedData.map(p => [
                `"${p.student.user.profile.fullName}"`,
                p.student.admissionNumber,
                `${p.student.className}-${p.student.sectionName}`,
                p.currentAverage,
                p.predictedScore,
                p.riskLevel.toUpperCase(),
                `"${p.predictionFactors.join('; ')}"`
            ]);
            
            const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', `student_predictions_${new Date().toISOString().split('T')[0]}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            showToast('CSV export generated successfully', 'success');
        } catch (error) {
            showToast('Failed to generate CSV', 'error');
        } finally {
            setIsExporting(false);
        }
    };

    const handleExportPDF = () => {
        setIsExporting(true);
        setIsExportMenuOpen(false);
        // Simulate PDF generation delay
        setTimeout(() => {
            setIsExporting(false);
            showToast('PDF Report with Analytics Charts downloaded', 'success');
        }, 2000);
    };

    const handleExportExcel = () => {
        setIsExporting(true);
        setIsExportMenuOpen(false);
        // Simulate Excel generation delay
        setTimeout(() => {
            setIsExporting(false);
            showToast('Excel Report generated successfully', 'success');
        }, 1500);
    };

    const handleScheduleReport = (config: any) => {
        showToast(`Report scheduled successfully for ${config.email}`, 'success');
    };

    const riskStyles = {
        high: 'bg-red-500/20 text-red-300 border-red-500',
        medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500',
        low: 'bg-green-500/20 text-green-300 border-green-500',
    };

    return (
        <div className="space-y-4">
            <ToastComponent />
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Student Performance Prediction</h2>
                
                {/* Export Dropdown */}
                <div className="relative" ref={exportMenuRef}>
                    <Button 
                        className="w-auto px-4" 
                        onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                        isLoading={isExporting}
                    >
                        <Icon name="file-text" className="w-4 h-4 mr-2" />
                        Export Report
                        <Icon name="arrow-down-left" className={`w-4 h-4 ml-2 transition-transform ${isExportMenuOpen ? 'rotate-180' : ''}`} />
                    </Button>
                    
                    {isExportMenuOpen && (
                        <div className="absolute right-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden animate-fade-in-scale">
                            <div className="p-2 text-xs font-bold text-gray-500 uppercase tracking-wider">Download As</div>
                            <button onClick={handleExportPDF} className="w-full text-left px-4 py-2.5 text-sm text-gray-200 hover:bg-gray-700 flex items-center">
                                <Icon name="file-text" className="w-4 h-4 mr-3 text-red-400" /> PDF Document
                            </button>
                            <button onClick={handleExportExcel} className="w-full text-left px-4 py-2.5 text-sm text-gray-200 hover:bg-gray-700 flex items-center">
                                <Icon name="file-plus" className="w-4 h-4 mr-3 text-green-400" /> Excel Spreadsheet
                            </button>
                            <button onClick={handleExportCSV} className="w-full text-left px-4 py-2.5 text-sm text-gray-200 hover:bg-gray-700 flex items-center">
                                <Icon name="file-text" className="w-4 h-4 mr-3 text-blue-400" /> CSV File
                            </button>
                            
                            <div className="border-t border-gray-700 my-1"></div>
                            <div className="p-2 text-xs font-bold text-gray-500 uppercase tracking-wider">Automation</div>
                            
                            <button 
                                onClick={() => {
                                    setIsExportMenuOpen(false);
                                    setIsScheduleModalOpen(true);
                                }} 
                                className="w-full text-left px-4 py-2.5 text-sm text-purple-300 hover:bg-gray-700 flex items-center"
                            >
                                <Icon name="clock" className="w-4 h-4 mr-3" /> Schedule Report
                            </button>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Early Warning System Banner */}
            {!isLoading && highRiskCount > 0 && (
                <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 flex items-start space-x-3 animate-pulse">
                    <Icon name="alert-triangle" className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                    <div>
                        <h3 className="text-red-200 font-bold">Early Warning Alert</h3>
                        <p className="text-red-300 text-sm mt-1">
                            There are <span className="font-bold underline">{highRiskCount} students</span> flagged as High Risk. Immediate intervention is recommended to prevent academic decline.
                        </p>
                        <button 
                            onClick={() => setFilter('high')}
                            className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded mt-2 transition-colors"
                        >
                            Filter High Risk Students
                        </button>
                    </div>
                </div>
            )}
            
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                    <label className="text-sm text-gray-400">Filter by Risk:</label>
                    <select value={filter} onChange={e => setFilter(e.target.value)} className="p-1.5 bg-gray-700 border border-gray-600 rounded-md text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500">
                        <option value="all">All Risks</option>
                        <option value="high">High Risk</option>
                        <option value="medium">Medium Risk</option>
                        <option value="low">Low Risk</option>
                    </select>
                </div>
                 <div className="flex items-center space-x-2">
                    <label className="text-sm text-gray-400">Sort by:</label>
                    <select value={sort} onChange={e => setSort(e.target.value)} className="p-1.5 bg-gray-700 border border-gray-600 rounded-md text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500">
                        <option value="riskLevel">Risk Level</option>
                        <option value="predictedScore">Predicted Score</option>
                        <option value="name">Student Name</option>
                    </select>
                </div>
            </div>

            <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-300">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-900/50 hidden md:table-header-group">
                             <tr>
                                <th className="p-4">Student</th>
                                <th className="p-4 text-center">Current Avg.</th>
                                <th className="p-4 text-center">Predicted Score</th>
                                <th className="p-4 text-center">Risk Level</th>
                                <th className="p-4">Key Factors</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>
                         <tbody className="divide-y divide-gray-700">
                            {isLoading && Array.from({length: 5}).map((_, i) => (
                                <tr key={i} className="animate-pulse"><td colSpan={6} className="p-6"><div className="h-4 bg-gray-700 rounded"></div></td></tr>
                            ))}
                            {!isLoading && filteredAndSortedData.map(p => (
                                <tr key={p.student.studentId} className="block md:table-row hover:bg-gray-700/30 transition-colors p-4 md:p-0">
                                    <td className="p-2 md:p-4 flex items-center space-x-3 md:table-cell">
                                        <img src={p.student.user.profile.photoUrl} alt={p.student.user.profile.fullName} className="w-10 h-10 rounded-full border border-gray-600" />
                                        <div>
                                            <p className="font-semibold text-white text-base md:text-sm">{p.student.user.profile.fullName}</p>
                                            <p className="text-xs text-gray-400">{p.student.className}-{p.student.sectionName}</p>
                                        </div>
                                    </td>
                                    <td className="p-2 md:p-4 text-center block md:table-cell" data-label="Current Avg.">
                                        <div className="flex justify-between md:block items-center">
                                            <span className="md:hidden text-gray-400 text-xs uppercase font-bold">Current Avg</span>
                                            <span className="text-lg font-semibold text-gray-200">{p.currentAverage}%</span>
                                        </div>
                                    </td>
                                    <td className="p-2 md:p-4 text-center block md:table-cell" data-label="Predicted Score">
                                        <div className="flex justify-between md:block items-center">
                                            <span className="md:hidden text-gray-400 text-xs uppercase font-bold">Predicted Score</span>
                                            <span className="text-lg font-bold text-purple-400">{p.predictedScore}%</span>
                                        </div>
                                    </td>
                                    <td className="p-2 md:p-4 text-center block md:table-cell" data-label="Risk Level">
                                        <div className="flex justify-between md:block items-center">
                                            <span className="md:hidden text-gray-400 text-xs uppercase font-bold">Risk Level</span>
                                            <span className={`px-2 py-1 font-bold rounded-full text-xs border capitalize inline-block ${riskStyles[p.riskLevel]}`}>
                                                {p.riskLevel}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-2 md:p-4 text-sm text-gray-400 block md:table-cell" data-label="Key Factors">
                                        <div className="md:hidden text-gray-400 text-xs uppercase font-bold mb-1">Key Factors</div>
                                        <span className="line-clamp-2 md:line-clamp-1">{p.predictionFactors.join(', ')}</span>
                                    </td>
                                    <td className="p-2 md:p-4 text-center block md:table-cell mt-2 md:mt-0">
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

            <ScheduleReportModal 
                isOpen={isScheduleModalOpen} 
                onClose={() => setIsScheduleModalOpen(false)}
                onSchedule={handleScheduleReport}
            />
        </div>
    );
};

export default StudentPerformanceAnalytics;
