import React from 'react';
import TestRunner from './TestRunner';

const TestingDashboard: React.FC = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Testing & QA</h1>
            <TestRunner />
        </div>
    );
};

export default TestingDashboard;
