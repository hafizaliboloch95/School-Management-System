
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { 
    Hostel, 
    HostelType, 
    HostelRoom, 
    HostelAllocation, 
    MessMenuDay, 
    VisitorLogEntry, 
    MaintenanceRequest, 
    HostelAnalyticsData 
} from '../types';
import { delay } from '../utils/delay';

// --- MOCK DATA ---
const hostels: Hostel[] = [
    {
        id: 'h-1',
        name: 'Sunshine Boys Hostel',
        code: 'BH-01',
        type: HostelType.BOYS,
        totalCapacity: 200,
        currentOccupancy: 180,
        wardenName: 'Mr. Rajesh Kumar',
        contactPhone: '+91 9876543210'
    },
    {
        id: 'h-2',
        name: 'Moonlight Girls Hostel',
        code: 'GH-01',
        type: HostelType.GIRLS,
        totalCapacity: 250,
        currentOccupancy: 240,
        wardenName: 'Mrs. Sunita Sharma',
        contactPhone: '+91 9876543211'
    }
];

let rooms: HostelRoom[] = [];
for (const hostel of hostels) {
    for (let i = 1; i <= hostel.totalCapacity / 2; i++) {
        const floor = Math.ceil(i / 20);
        const type = faker.helpers.arrayElement(['single', 'double', 'triple', 'dormitory']);
        const capacity = type === 'single' ? 1 : type === 'double' ? 2 : type === 'triple' ? 3 : 6;
        const currentOccupancy = faker.number.int({ min: 0, max: capacity });
        
        rooms.push({
            id: `room-${hostel.id}-${i}`,
            hostelId: hostel.id,
            roomNumber: `${floor}0${i % 20 === 0 ? 20 : i % 20}`,
            floorNumber: floor,
            type: type as any,
            capacity,
            currentOccupancy,
            rent: type === 'single' ? 5000 : type === 'double' ? 3500 : 2500,
            status: currentOccupancy === capacity ? 'full' : 'available',
            occupants: Array.from({ length: currentOccupancy }, () => ({
                studentId: `stu-${faker.number.int({ min: 1, max: 1000 })}`,
                name: faker.person.fullName()
            }))
        });
    }
}

const messMenu: MessMenuDay[] = [
    { day: 'Monday', breakfast: ['Idli', 'Sambar', 'Chutney'], lunch: ['Rice', 'Dal', 'Veg Curry', 'Curd'], snacks: ['Tea', 'Biscuits'], dinner: ['Chapati', 'Paneer Butter Masala', 'Salad'] },
    { day: 'Tuesday', breakfast: ['Poha', 'Upma'], lunch: ['Rice', 'Sambar', 'Aloo Fry'], snacks: ['Coffee', 'Samosa'], dinner: ['Rice', 'Dal Makhani', 'Pickle'] },
    { day: 'Wednesday', breakfast: ['Dosa', 'Chutney'], lunch: ['Veg Biryani', 'Raita'], snacks: ['Tea', 'Cake'], dinner: ['Chapati', 'Mix Veg', 'Sweet'] },
    { day: 'Thursday', breakfast: ['Puri', 'Bhaji'], lunch: ['Rice', 'Rasam', 'Beans Curry'], snacks: ['Milk', 'Fruit'], dinner: ['Rice', 'Egg Curry', 'Salad'] },
    { day: 'Friday', breakfast: ['Bread', 'Jam', 'Omelette'], lunch: ['Lemon Rice', 'Curd Rice'], snacks: ['Tea', 'Bajji'], dinner: ['Fried Rice', 'Manchurian'] },
    { day: 'Saturday', breakfast: ['Pongal', 'Vada'], lunch: ['Rice', 'Dal', 'Palak Paneer'], snacks: ['Coffee', 'Sandwich'], dinner: ['Chapati', 'Chana Masala'] },
    { day: 'Sunday', breakfast: ['Chole', 'Bhature'], lunch: ['Chicken Biryani', 'Veg Pulao'], snacks: ['Juice'], dinner: ['Rice', 'Dal', 'Jeera Rice'] },
];

let visitors: VisitorLogEntry[] = Array.from({ length: 10 }, (_, i) => ({
    id: `vis-${i}`,
    visitorName: faker.person.fullName(),
    studentId: `stu-${faker.number.int({min: 1, max: 50})}`,
    studentName: faker.person.fullName(),
    relation: faker.helpers.arrayElement(['Father', 'Mother', 'Brother', 'Sister']),
    checkInTime: faker.date.recent().toISOString(),
    checkOutTime: Math.random() > 0.5 ? faker.date.recent().toISOString() : undefined,
    purpose: 'Personal Visit'
}));

let maintenanceRequests: MaintenanceRequest[] = Array.from({ length: 8 }, (_, i) => ({
    id: `maint-${i}`,
    hostelId: 'h-1',
    roomNumber: `${faker.number.int({min:1, max:5})}0${faker.number.int({min:1, max:9})}`,
    issueType: faker.helpers.arrayElement(['Electrical', 'Plumbing', 'Carpentry']),
    description: faker.lorem.sentence(),
    priority: faker.helpers.arrayElement(['low', 'medium', 'high', 'urgent']),
    status: faker.helpers.arrayElement(['pending', 'in_progress', 'completed']),
    reportedDate: faker.date.recent({ days: 5 }).toISOString().split('T')[0]
}));


// --- API FUNCTIONS ---

export const getHostels = async (): Promise<Hostel[]> => {
    await delay(500);
    return [...hostels];
};

export const getRooms = async (hostelId: string): Promise<HostelRoom[]> => {
    await delay(600);
    return rooms.filter(r => r.hostelId === hostelId);
};

export const getMessMenu = async (): Promise<MessMenuDay[]> => {
    await delay(400);
    return [...messMenu];
};

export const getVisitorLog = async (): Promise<VisitorLogEntry[]> => {
    await delay(500);
    return [...visitors].sort((a, b) => new Date(b.checkInTime).getTime() - new Date(a.checkInTime).getTime());
};

export const logVisitor = async (entry: Omit<VisitorLogEntry, 'id'>): Promise<VisitorLogEntry> => {
    await delay(800);
    const newEntry = { ...entry, id: `vis-${visitors.length + 1}` };
    visitors.unshift(newEntry);
    return newEntry;
};

export const checkoutVisitor = async (visitorId: string): Promise<void> => {
    await delay(500);
    const index = visitors.findIndex(v => v.id === visitorId);
    if (index > -1) {
        visitors[index].checkOutTime = new Date().toISOString();
    }
};

export const getMaintenanceRequests = async (): Promise<MaintenanceRequest[]> => {
    await delay(600);
    return [...maintenanceRequests];
};

export const createMaintenanceRequest = async (req: Omit<MaintenanceRequest, 'id' | 'status' | 'reportedDate'>): Promise<MaintenanceRequest> => {
    await delay(800);
    const newReq: MaintenanceRequest = {
        ...req,
        id: `maint-${maintenanceRequests.length + 1}`,
        status: 'pending',
        reportedDate: new Date().toISOString().split('T')[0]
    };
    maintenanceRequests.unshift(newReq);
    return newReq;
};

export const getHostelAnalytics = async (): Promise<HostelAnalyticsData> => {
    await delay(800);
    return {
        totalCapacity: 450,
        currentOccupancy: 420,
        occupancyRate: 93.3,
        studentsPresentToday: 410,
        pendingMaintenance: maintenanceRequests.filter(m => m.status !== 'completed').length,
        activeVisitors: visitors.filter(v => !v.checkOutTime).length
    };
};
