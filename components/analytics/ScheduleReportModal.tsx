
import React, { useState } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Input from '../common/Input';
import Icon from '../common/Icon';

interface ScheduleReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (config: any) => void;
}

const ScheduleReportModal: React.FC<ScheduleReportModalProps> = ({ isOpen, onClose, onSchedule }) => {
    const [email, setEmail] = useState('');
    const [frequency, setFrequency] = useState('weekly');
    const [day, setDay] = useState('monday');
    const [format, setFormat] = useState('pdf');
    const [includeCharts, setIncludeCharts] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            onSchedule({ email, frequency, day, format, includeCharts });
            setIsLoading(false);
            onClose();
        }, 1500);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Schedule Automated Report" size="md">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="bg-purple-900/20 p-4 rounded-lg border border-purple-500/30 flex items-start space-x-3">
                    <Icon name="clock" className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                    <div>
                        <h4 className="font-semibold text-purple-200 text-sm">Automated Delivery</h4>
                        <p className="text-xs text-purple-300/80 mt-1">
                            Reports will be generated and sent automatically based on your preferences. 
                            School branding and analytics charts will be included by default.
                        </p>
                    </div>
                </div>

                <Input 
                    label="Recipient Email(s)" 
                    placeholder="admin@school.com, principal@school.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Frequency</label>
                        <select 
                            value={frequency} 
                            onChange={(e) => setFrequency(e.target.value)}
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Day</label>
                        <select 
                            value={day} 
                            onChange={(e) => setDay(e.target.value)}
                            disabled={frequency === 'daily'}
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                        >
                            <option value="monday">Monday</option>
                            <option value="friday">Friday</option>
                            <option value="1">1st of Month</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Format</label>
                        <select 
                            value={format} 
                            onChange={(e) => setFormat(e.target.value)}
                            className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="pdf">PDF Document</option>
                            <option value="excel">Excel Spreadsheet</option>
                            <option value="csv">CSV File</option>
                        </select>
                    </div>
                    <div className="flex items-center h-full pt-6">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input 
                                type="checkbox" 
                                checked={includeCharts} 
                                onChange={(e) => setIncludeCharts(e.target.checked)}
                                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-500 rounded bg-gray-700"
                            />
                            <span className="text-sm text-gray-300">Include Visual Charts</span>
                        </label>
                    </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-700">
                    <Button variant="secondary" onClick={onClose} type="button" className="w-auto">Cancel</Button>
                    <Button type="submit" isLoading={isLoading} className="w-auto">
                        <Icon name="calendar" className="w-4 h-4 mr-2" />
                        Schedule Report
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default ScheduleReportModal;
