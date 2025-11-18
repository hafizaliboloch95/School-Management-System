import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { Notice, Conversation, Message, MessageType, CalendarEvent, EventType } from '../types';

let mockNotices: Notice[] = [];
let mockConversations: Conversation[] = [];
let mockMessages: Record<string, Message[]> = {};
let mockEvents: CalendarEvent[] = [];


const populateInitialData = () => {
    if (mockConversations.length > 0) return;

    // 1. Create Notices with Polls
    mockNotices = Array.from({ length: 15 }, (_, i) => {
        const priority = faker.helpers.weightedArrayElement([
            { weight: 1, value: 'urgent' as const },
            { weight: 3, value: 'high' as const },
            { weight: 6, value: 'normal' as const },
        ]);
        const category = faker.helpers.arrayElement(['academic', 'administrative', 'events', 'general'] as const);
        const posterFirstName = faker.person.firstName();
        const posterLastName = faker.person.lastName();
        
        const notice: Notice = {
            id: `notice-${i + 1}`,
            title: faker.lorem.sentence(5),
            content: faker.lorem.paragraphs(3),
            priority,
            category,
            postedBy: `${posterFirstName} ${posterLastName}`,
            postedAt: faker.date.recent({ days: 10 }).toISOString(),
            attachments: Math.random() > 0.7 ? [{ name: 'Details.pdf', url: '#' }] : [],
        };

        // Add a poll to some notices
        if (i % 5 === 0) {
            const options = [
                { id: 'opt1', text: 'Yes, definitely!', votes: faker.number.int({ min: 10, max: 50 }) },
                { id: 'opt2', text: 'Maybe', votes: faker.number.int({ min: 5, max: 20 }) },
                { id: 'opt3', text: 'No, not interested', votes: faker.number.int({ min: 2, max: 15 }) },
            ];
            const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);
            notice.poll = {
                question: 'Are you interested in a school-wide coding competition?',
                options,
                totalVotes,
            };
            notice.title = `[POLL] ${notice.title}`;
        }

        return notice;
    }).sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());

    // 2. Create Conversations and Messages
    const currentUser = { id: 'current-user', name: 'You' };
    const users = Array.from({ length: 10 }, () => {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        return {
            id: faker.string.uuid(),
            name: `${firstName} ${lastName}`,
            avatar: faker.image.avatar(),
        };
    });

    // Group chats
    mockConversations.push({
        id: 'group-1', type: 'group', name: 'Grade 10 - Announcements', avatarUrl: `https://i.pravatar.cc/150?u=group1`, unreadCount: 2,
        participants: [currentUser, ...users.slice(0, 5)],
        lastMessage: { text: 'Reminder: The science fair is tomorrow!', timestamp: faker.date.recent({days: 1}).toISOString() }
    });
    mockConversations.push({
        id: 'group-2', type: 'group', name: 'Maths Club', avatarUrl: `https://i.pravatar.cc/150?u=group2`, unreadCount: 0,
        participants: [currentUser, ...users.slice(3, 8)],
        lastMessage: { text: 'Great work on the last problem set.', timestamp: faker.date.recent({days: 2}).toISOString() }
    });

    // One-on-one chats
    users.forEach((user, i) => {
        mockConversations.push({
            id: `convo-${i}`, type: 'one-on-one', name: user.name, avatarUrl: user.avatar, unreadCount: i % 3 === 0 ? faker.number.int({min: 1, max: 5}) : 0,
            participants: [currentUser, user],
            lastMessage: { text: faker.lorem.sentence(), timestamp: faker.date.recent({days: 5}).toISOString() }
        })
    });
    mockConversations.sort((a,b) => new Date(b.lastMessage.timestamp).getTime() - new Date(a.lastMessage.timestamp).getTime());

    // Generate messages for each conversation
    mockConversations.forEach(convo => {
        const messages: Message[] = [];
        for (let i=0; i < 20; i++) {
            const sender = faker.helpers.arrayElement(convo.participants);
            const messageType = faker.helpers.weightedArrayElement([
                {weight: 8, value: MessageType.TEXT},
                {weight: 1, value: MessageType.IMAGE},
                {weight: 1, value: MessageType.FILE},
            ]);
            
            const message: Message = {
                id: `msg-${convo.id}-${i}`,
                senderId: sender.id,
                senderName: sender.name,
                senderPhoto: convo.avatarUrl,
                timestamp: faker.date.recent({days: 3}).toISOString(),
                type: messageType,
                content: messageType === MessageType.TEXT ? faker.lorem.sentence() : (messageType === MessageType.IMAGE ? faker.image.urlLoremFlickr({ category: 'nature' }) : 'report.pdf'),
                fileName: messageType === MessageType.FILE ? 'report.pdf' : undefined,
                fileSize: messageType === MessageType.FILE ? '1.2 MB' : undefined,
                isRead: true,
            };
            messages.push(message);
        }
        messages.sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
        mockMessages[convo.id] = messages;
    });

    // 3. Create Calendar Events
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    mockEvents = [
        { id: 'evt-1', title: 'Mid-Term Exams', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-15`, type: EventType.EXAM, description: 'Exams for Grades 9-12.' },
        { id: 'evt-2', title: 'Science Fair', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-20`, type: EventType.EVENT, description: 'Annual school science fair.' },
        { id: 'evt-3', title: 'National Holiday', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-26`, type: EventType.HOLIDAY },
        { id: 'evt-4', title: 'Virtual Class: Physics', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-18`, type: EventType.VIRTUAL_CLASS, startTime: '11:00', endTime: '12:00', link: '#' },
        { id: 'evt-5', title: 'Parent-Teacher Meeting', date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-28`, type: EventType.EVENT, description: 'Discuss student progress.' },
    ];
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const getNotices = async (): Promise<Notice[]> => {
    populateInitialData();
    await delay(500);
    return JSON.parse(JSON.stringify(mockNotices));
};

export const getConversations = async (): Promise<Conversation[]> => {
    populateInitialData();
    await delay(600);
    return JSON.parse(JSON.stringify(mockConversations));
};

export const getMessages = async (conversationId: string): Promise<Message[]> => {
    populateInitialData();
    await delay(400);
    return JSON.parse(JSON.stringify(mockMessages[conversationId] || []));
};

export const getEvents = async (): Promise<CalendarEvent[]> => {
    populateInitialData();
    await delay(500);
    return JSON.parse(JSON.stringify(mockEvents));
};