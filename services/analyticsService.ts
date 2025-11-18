import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { StudentPerformancePrediction, PerformanceHistory, Student } from '../types';
import * as studentService from './studentService';

// --- MOCK PREDICTIVE MODEL ---

const generatePerformanceHistory = (baseScore: number): PerformanceHistory[] => {
    const history: PerformanceHistory[] = [];
    let currentScore = baseScore;
    const labels = ["Term 1", "Quarterly", "Term 2", "Mid-Term"];

    for (const label of labels) {
        history.push({
            label,
            score: Math.min(99, Math.max(40, currentScore)),
        });
        currentScore += faker.number.int({ min: -10, max: 10 });
    }
    return history;
};


const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getStudentPerformancePredictions = async (): Promise<StudentPerformancePrediction[]> => {
    await delay(1500); // Simulate heavy computation
    const { students } = await studentService.getStudents(1, 20, { status: 'active' });

    const predictions: StudentPerformancePrediction[] = [];

    for (const student of students) {
        const baseScore = faker.number.int({ min: 55, max: 85 });
        const history = generatePerformanceHistory(baseScore);
        const lastThreeScores = history.slice(-3).map(h => h.score);
        const currentAverage = Math.round(lastThreeScores.reduce((a, b) => a + b, 0) / lastThreeScores.length);

        let predictedScore = currentAverage;
        const predictionFactors: string[] = [];
        const recommendations: string[] = [];

        // Factor 1: Performance Trend
        const trend = (lastThreeScores[2] - lastThreeScores[0]);
        predictedScore += trend * 0.5; // Weight trend
        if (trend < -5) {
            predictionFactors.push("Declining test scores");
            recommendations.push("Identify weak subjects and provide targeted revision material.");
        }

        // Factor 2: Mock Attendance
        const attendance = faker.number.int({ min: 70, max: 100 });
        if (attendance < 80) {
            predictedScore -= 5;
            predictionFactors.push(`Low attendance (${attendance}%)`);
            recommendations.push("Schedule a parent-teacher conference to discuss attendance issues.");
        }

        // Factor 3: Mock Assignment Submission
        const assignments = faker.number.int({ min: 60, max: 100 });
        if (assignments < 75) {
            predictedScore -= 3;
            predictionFactors.push("Inconsistent assignment submission");
            recommendations.push("Set up a weekly check-in to track assignment progress.");
        }
        
        predictedScore = Math.round(Math.max(40, Math.min(98, predictedScore)));

        let riskLevel: 'low' | 'medium' | 'high';
        if (predictedScore < 60) {
            riskLevel = 'high';
            recommendations.push("Arrange for extra tutoring or remedial classes immediately.");
        } else if (predictedScore < 75) {
            riskLevel = 'medium';
             recommendations.push("Monitor progress closely over the next month.");
        } else {
            riskLevel = 'low';
        }
        if (predictionFactors.length === 0) {
            predictionFactors.push("Consistent academic performance.");
        }


        predictions.push({
            student,
            currentAverage,
            predictedScore,
            riskLevel,
            predictionFactors,
            recommendations,
            history
        });
    }

    return predictions;
};