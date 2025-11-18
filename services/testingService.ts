import { TestRunReport } from '../types';
import { delay } from '../utils/delay';

export const runAllTests = async (): Promise<TestRunReport> => {
    await delay(2500); // Simulate test execution time

    const report: TestRunReport = {
        suites: [
            {
                fileName: 'services/authService.test.ts',
                status: 'passed',
                duration: 312,
                tests: [
                    { description: 'should login successfully with correct credentials', status: 'passed', duration: 115 },
                    { description: 'should fail login with incorrect password', status: 'passed', duration: 108 },
                    { description: 'should lock account after 5 failed attempts', status: 'passed', duration: 90 },
                ],
            },
            {
                fileName: 'components/auth/LoginForm.test.tsx',
                status: 'passed',
                duration: 540,
                tests: [
                    { description: 'renders all input fields and buttons', status: 'passed', duration: 150 },
                    { description: 'allows user to type in email and password', status: 'passed', duration: 120 },
                    { description: 'shows an error message on failed login', status: 'passed', duration: 270 },
                ],
            },
            {
                fileName: 'components/fees/FeeCollection.test.tsx',
                status: 'failed',
                duration: 855,
                tests: [
                    { description: 'searches for a student and displays fee summary', status: 'passed', duration: 410 },
                    { description: 'collects payment and shows receipt', status: 'passed', duration: 350 },
                    { 
                        description: 'handles case where no student is found', 
                        status: 'failed', 
                        duration: 95,
                        error: 'Expected toast message "No student found" to be in the document, but it was not found.'
                    },
                ],
            },
        ],
        summary: {
            totalSuites: 3,
            passedSuites: 2,
            totalTests: 9,
            passedTests: 8,
            duration: 1707,
        },
        coverage: {
            statements: 82.1,
            branches: 75.0,
            functions: 88.2,
            lines: 81.5,
        },
    };

    return report;
};
