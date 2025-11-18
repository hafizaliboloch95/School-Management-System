import React, { useState, useEffect } from 'react';
import { TestRunReport, TestSuite, TestCase } from '../../types';
import * as testingService from '../../services/testingService';
import Button from '../common/Button';
import Icon from '../common/Icon';

const TestRunner: React.FC = () => {
    const [report, setReport] = useState<TestRunReport | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    const handleRunTests = async () => {
        setIsRunning(true);
        setReport(null);
        const result = await testingService.runAllTests();
        setReport(result);
        setIsRunning(false);
    };

    return (
        <div className="bg-gray-800 rounded-lg p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Test Suite Runner</h2>
                <Button onClick={handleRunTests} isLoading={isRunning} className="w-auto">
                    {isRunning ? 'Running Tests...' : 'Run All Tests'}
                </Button>
            </div>

            {isRunning && <div className="text-center p-10 text-lg text-purple-300 animate-pulse">Executing test suites...</div>}
            
            {report && (
                <div className="space-y-6 animate-fade-in">
                    <Summary report={report} />
                    <Coverage report={report} />
                    <Details suites={report.suites} />
                </div>
            )}
            
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

const Summary: React.FC<{ report: TestRunReport }> = ({ report }) => (
    <div className="bg-gray-900/50 p-4 rounded-lg">
        <h3 className="font-semibold mb-3">Test Run Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <SummaryStat label="Test Suites" value={`${report.summary.passedSuites} / ${report.summary.totalSuites} passed`} />
            <SummaryStat label="Tests" value={`${report.summary.passedTests} / ${report.summary.totalTests} passed`} />
            <SummaryStat label="Duration" value={`${(report.summary.duration / 1000).toFixed(2)}s`} />
            <div className={`p-3 rounded-md ${report.summary.totalTests === report.summary.passedTests ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                <p className="text-sm">Overall Status</p>
                <p className="text-xl font-bold">{report.summary.totalTests === report.summary.passedTests ? 'PASS' : 'FAIL'}</p>
            </div>
        </div>
    </div>
);

const SummaryStat: React.FC<{ label: string, value: string }> = ({ label, value }) => (
    <div className="bg-gray-800 p-3 rounded-md">
        <p className="text-sm text-gray-400">{label}</p>
        <p className="text-xl font-bold">{value}</p>
    </div>
);

const Coverage: React.FC<{ report: TestRunReport }> = ({ report }) => (
     <div className="bg-gray-900/50 p-4 rounded-lg">
        <h3 className="font-semibold mb-3">Code Coverage</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <CoverageBar label="Statements" percentage={report.coverage.statements} />
            <CoverageBar label="Branches" percentage={report.coverage.branches} />
            <CoverageBar label="Functions" percentage={report.coverage.functions} />
            <CoverageBar label="Lines" percentage={report.coverage.lines} />
        </div>
    </div>
);

const CoverageBar: React.FC<{ label: string, percentage: number }> = ({ label, percentage }) => {
    const getColor = (p: number) => {
        if (p >= 80) return 'bg-green-500';
        if (p >= 50) return 'bg-yellow-500';
        return 'bg-red-500';
    };
    return (
        <div>
            <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">{label}</span>
                <span className="font-semibold">{percentage}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div className={`${getColor(percentage)} h-2.5 rounded-full transition-all duration-1000`} style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

const Details: React.FC<{ suites: TestSuite[] }> = ({ suites }) => (
    <div className="space-y-3">
        {suites.map(suite => <SuiteDetails key={suite.fileName} suite={suite} />)}
    </div>
);

const SuiteDetails: React.FC<{ suite: TestSuite }> = ({ suite }) => {
    const [isOpen, setIsOpen] = useState(suite.status === 'failed');
    const isPassed = suite.status === 'passed';
    return (
        <div className="bg-gray-900/50 rounded-lg overflow-hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-3">
                <div className="flex items-center">
                    <span className={`px-3 py-1 text-xs font-bold rounded-md ${isPassed ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                        {isPassed ? 'PASS' : 'FAIL'}
                    </span>
                    <span className="ml-3 font-mono text-sm text-gray-300">{suite.fileName}</span>
                </div>
                <span className="text-xs text-gray-400">({(suite.duration / 1000).toFixed(2)}s)</span>
            </button>
            {isOpen && (
                <div className="px-4 pb-3 border-t border-gray-700">
                    <ul className="space-y-2 mt-3">
                        {suite.tests.map(test => <TestDetails key={test.description} test={test} />)}
                    </ul>
                </div>
            )}
        </div>
    );
};

const TestDetails: React.FC<{ test: TestCase }> = ({ test }) => {
    const isPassed = test.status === 'passed';
    return (
        <li className="text-sm">
            <div className="flex items-center">
                <Icon name={isPassed ? 'check' : 'x'} className={`w-4 h-4 mr-2 flex-shrink-0 ${isPassed ? 'text-green-400' : 'text-red-400'}`} />
                <span className="text-gray-300 flex-grow">{test.description}</span>
                <span className="text-gray-500 text-xs">({test.duration}ms)</span>
            </div>
            {!isPassed && test.error && (
                <div className="ml-6 mt-1 p-2 bg-red-900/30 rounded-md font-mono text-xs text-red-300">
                    {test.error}
                </div>
            )}
        </li>
    );
};

export default TestRunner;
