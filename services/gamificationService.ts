import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { GamificationData, Badge, LeaderboardEntry, Challenge } from '../types';
import { delay } from '../utils/delay';

const badges: Omit<Badge, 'isEarned'>[] = [
    { id: 'badge-1', name: 'Punctual Pro', description: 'Maintain 100% attendance for a month.', icon: 'shield-check' },
    { id: 'badge-2', name: 'Homework Hero', description: 'Submit all assignments on time for a month.', icon: 'award' },
    { id: 'badge-3', name: 'Math Wizard', description: 'Score above 95% in a Math exam.', icon: 'star' },
    { id: 'badge-4', name: 'Top Achiever', description: 'Rank 1st in any exam.', icon: 'trophy' },
    // FIX: Replaced invalid icon 'book-open' with 'award' to match Badge type.
    { id: 'badge-5', name: 'Book Worm', description: 'Read 5 library books in a month.', icon: 'award' },
    // FIX: Replaced invalid icon 'check-circle' with 'shield-check' to match Badge type.
    { id: 'badge-6', name: 'Perfect Score', description: 'Get a perfect score in any quiz.', icon: 'shield-check' },
];

const challenges: Omit<Challenge, 'isCompleted'>[] = [
    { id: 'chal-1', title: 'Daily Quiz', description: 'Complete today\'s 5-minute quiz on Physics.', points: 50 },
    { id: 'chal-2', title: 'Collaboration Master', description: 'Help a classmate with a difficult problem.', points: 100 },
    { id: 'chal-3', title: 'Punctuality Pro', description: 'Maintain perfect attendance for a week.', points: 75 },
];

let mockGamificationData: GamificationData | null = null;

const generateMockData = (userId: string): GamificationData => {
    // Generate leaderboard
    const leaderboard: LeaderboardEntry[] = Array.from({ length: 10 }, (_, i) => {
        const points = faker.number.int({ min: 1500, max: 5000 - i * 100 });
        return {
            rank: i + 1,
            studentId: `stu-${i + 1}`,
            studentName: faker.person.fullName(),
            studentPhoto: `https://i.pravatar.cc/150?u=student-leader-${i}`,
            points: points,
            isCurrentUser: false, // will be set later
        };
    }).sort((a, b) => b.points - a.points);
    
    leaderboard.forEach((entry, i) => entry.rank = i + 1);

    // Create current user profile and insert into leaderboard
    const currentUserProfile = {
        userId,
        level: faker.number.int({ min: 5, max: 20 }),
        xp: faker.number.int({ min: 100, max: 900 }),
        xpForNextLevel: 1000,
        points: faker.number.int({ min: 2000, max: 4000 }),
    };

    const currentUserLeaderboardEntry: LeaderboardEntry = {
        rank: 0, // will be calculated
        studentId: userId, // Assuming user is a student for demo
        studentName: 'You',
        studentPhoto: 'https://i.pravatar.cc/150?u=current-user', // Use a consistent avatar for the logged-in user
        points: currentUserProfile.points,
        isCurrentUser: true,
    };
    
    let userPlaced = false;
    for(let i=0; i< leaderboard.length; i++) {
        if(currentUserLeaderboardEntry.points > leaderboard[i].points) {
            leaderboard.splice(i, 0, currentUserLeaderboardEntry);
            userPlaced = true;
            break;
        }
    }
    if(!userPlaced) leaderboard.push(currentUserLeaderboardEntry);
    
    leaderboard.forEach((entry, i) => entry.rank = i + 1);
    
    // Final badge and challenge generation
    const finalBadges = badges.map(b => ({
        ...b,
        isEarned: Math.random() > 0.5,
    }));

    const finalChallenges = challenges.map(c => ({
        ...c,
        isCompleted: Math.random() > 0.6,
    }));
    
    return {
        profile: currentUserProfile,
        badges: finalBadges,
        leaderboard: leaderboard.slice(0, 10), // Take top 10
        challenges: finalChallenges,
    };
};

export const getGamificationData = async (userId: string): Promise<GamificationData> => {
    await delay(1000);
    // Generate new data each time for demonstration purposes
    mockGamificationData = generateMockData(userId);
    return JSON.parse(JSON.stringify(mockGamificationData));
};
