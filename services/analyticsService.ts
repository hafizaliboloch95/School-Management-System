
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { StudentPerformancePrediction, PerformanceHistory } from '../types';
import * as studentService from './studentService';
import { delay } from '../utils/delay';

// --- MOCK PREDICTIVE MODEL ---

const generatePerformanceHistory = (baseScore: number): PerformanceHistory[] => {
    const history: PerformanceHistory[] = [];
    let currentScore = baseScore;
    const labels = ["Term 1", "Quarterly", "Term 2", "Mid-Term", "Pre-Final"];

    for (const label of labels) {
        // Add some volatility to simulate real performance changes
        currentScore += faker.number.int({ min: -10, max: 10 });
        // Clamp score between realistic bounds
        currentScore = Math.min(99, Math.max(35, currentScore));
        
        history.push({
            label,
            score: currentScore,
        });
    }
    return history;
};

export const getStudentPerformancePredictions = async (): Promise<StudentPerformancePrediction[]> => {
    await delay(1000); // Simulate computation delay for the "AI" model
    
    // Get all active students to analyze (increased limit to cover more students)
    const { students } = await studentService.getStudents(1, 500, { status: 'active' });
    
    const predictions: StudentPerformancePrediction[] = [];

    for (const student of students) {
        // Base score seed for history generation
        const baseScore = faker.number.int({ min: 50, max: 90 });
        const history = generatePerformanceHistory(baseScore);
        
        // Calculate current average based on historical data
        const totalScore = history.reduce((sum, h) => sum + h.score, 0);
        const currentAverage = Math.round(totalScore / history.length);
        
        // Start prediction calculation with current average
        let predictedScore = currentAverage;
        const predictionFactors: string[] = [];
        const recommendations: string[] = [];
        
        // 1. Trend Analysis (Slope of last 3 scores)
        // If grades are trending down, it negatively impacts the prediction
        const recentScores = history.slice(-3).map(h => h.score);
        if (recentScores.length >= 2) {
            const trend = recentScores[recentScores.length - 1] - recentScores[0];
            // Apply trend weight
            predictedScore += trend * 0.6;
            
            if (trend < -5) {
                predictionFactors.push("Downward trend in recent exams");
                recommendations.push("Review recent exam papers to identify conceptual gaps.");
            } else if (trend > 5) {
                predictionFactors.push("Positive performance trajectory");
            }
        }

        // 2. Attendance Factor (Mock data)
        // Attendance below 85% significantly hurts predicted performance
        const attendancePercentage = faker.number.int({ min: 65, max: 100 });
        if (attendancePercentage < 85) {
            const penalty = (85 - attendancePercentage) * 0.5;
            predictedScore -= penalty;
            predictionFactors.push(`Low attendance (${attendancePercentage}%)`);
            recommendations.push("Schedule counseling for attendance improvement.");
        }

        // 3. Assignment Submission Factor (Mock data)
        // Inconsistent homework submissions lower the predicted score
        const assignmentSubmissionRate = faker.number.int({ min: 50, max: 100 });
        if (assignmentSubmissionRate < 80) {
            const penalty = (80 - assignmentSubmissionRate) * 0.3;
            predictedScore -= penalty;
            predictionFactors.push("Inconsistent assignment submissions");
            recommendations.push("Monitor daily homework completion.");
        }

        // Clamp prediction to 0-100 range
        predictedScore = Math.round(Math.min(100, Math.max(0, predictedScore)));

        // Determine Risk Level based on predicted score
        let riskLevel: 'low' | 'medium' | 'high';
        if (predictedScore < 60) {
            riskLevel = 'high';
            if (!recommendations.includes("Schedule remedial classes.")) {
                recommendations.push("Schedule remedial classes immediately.");
            }
             predictionFactors.push("Critical score projection");
        } else if (predictedScore <= 75) {
            riskLevel = 'medium';
            recommendations.push("Encourage participation in peer study groups.");
        } else {
            riskLevel = 'low';
            if (Math.random() > 0.7) recommendations.push("Consider advanced placement or olympiad participation.");
        }
        
        // Fallback if no specific factors were flagged
        if (predictionFactors.length === 0) predictionFactors.push("Stable performance indicators");
        if (recommendations.length === 0) recommendations.push("Maintain current study schedule.");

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

    // Sort predictions by Risk Level (High -> Medium -> Low) to prioritize attention
    const riskOrder = { high: 0, medium: 1, low: 2 };
    predictions.sort((a, b) => riskOrder[a.riskLevel] - riskOrder[b.riskLevel]);

    return predictions;
};
