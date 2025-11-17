
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { Notice } from '../types';

let mockNotices: Notice[] = [];

const populateInitialData = () => {
    if (mockNotices.length > 0) return;

    mockNotices = Array.from({ length: 15 }, (_, i) => {
        const priority = faker.helpers.weightedArrayElement([
            { weight: 1, value: 'urgent' as const },
            { weight: 3, value: 'high' as const },
            { weight: 6, value: 'normal' as const },
        ]);
        const category = faker.helpers.arrayElement(['academic', 'administrative', 'events', 'general'] as const);
        
        return {
            id: `notice-${i + 1}`,
            title: faker.lorem.sentence(5),
            content: faker.lorem.paragraphs(3),
            priority,
            category,
            postedBy: faker.person.fullName(),
            postedAt: faker.date.recent({ days: 10 }).toISOString(),
            attachments: Math.random() > 0.7 ? [{ name: 'Details.pdf', url: '#' }] : [],
        };
    }).sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getNotices = async (): Promise<Notice[]> => {
    populateInitialData();
    await delay(500);
    return JSON.parse(JSON.stringify(mockNotices));
};
