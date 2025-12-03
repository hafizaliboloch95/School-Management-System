
import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import { 
    Vehicle, 
    VehicleType, 
    VehicleStatus, 
    TransportRoute, 
    Driver, 
    TransportAnalyticsData 
} from '../types';
import { delay } from '../utils/delay';

// --- MOCK DATA ---
const vehicleModels = ['Tata Starbus', 'Ashok Leyland Sunshine', 'Force Traveller', 'SML Isuzu'];
const manufacturers = ['Tata Motors', 'Ashok Leyland', 'Force Motors', 'SML Isuzu'];

let mockVehicles: Vehicle[] = [];
let mockRoutes: TransportRoute[] = [];
let mockDrivers: Driver[] = [];

const generateMockData = () => {
    if (mockVehicles.length > 0) return;

    // Vehicles
    for (let i = 1; i <= 15; i++) {
        mockVehicles.push({
            id: `veh-${i}`,
            vehicleNumber: `KA-${faker.number.int({min:10, max:99})}-EP-${faker.number.int({min:1000, max:9999})}`,
            type: i < 12 ? VehicleType.BUS : VehicleType.VAN,
            model: faker.helpers.arrayElement(vehicleModels),
            manufacturer: faker.helpers.arrayElement(manufacturers),
            seatingCapacity: i < 12 ? 40 : 15,
            currentCapacityUsed: faker.number.int({min: 10, max: 38}),
            fuelType: 'diesel',
            status: faker.helpers.weightedArrayElement([
                { weight: 0.8, value: VehicleStatus.ACTIVE },
                { weight: 0.1, value: VehicleStatus.MAINTENANCE },
                { weight: 0.1, value: VehicleStatus.OUT_OF_SERVICE },
            ]),
            gpsDeviceId: `GPS-${faker.string.alphanumeric(8).toUpperCase()}`,
            photoUrl: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0Jj8gK5bF-x7gK-2gK2gK2gK2gK2gK2gK2g&s`, // Placeholder
            lastServiceDate: faker.date.recent({days: 60}).toISOString().split('T')[0],
            nextServiceDate: faker.date.soon({days: 90}).toISOString().split('T')[0],
            insuranceExpiryDate: faker.date.future().toISOString().split('T')[0],
            currentLocation: {
                lat: 12.9716 + (Math.random() - 0.5) * 0.1,
                lng: 77.5946 + (Math.random() - 0.5) * 0.1,
            },
            currentSpeed: 0,
        });
    }

    // Routes
    for (let i = 1; i <= 10; i++) {
        const stops = Array.from({length: faker.number.int({min: 5, max: 10})}, (_, idx) => ({
            id: `stop-${i}-${idx}`,
            stopName: faker.location.street(), // Fixed: streetName() does not exist in new faker versions
            address: faker.location.streetAddress(),
            lat: 12.9716 + (Math.random() - 0.5) * 0.05,
            lng: 77.5946 + (Math.random() - 0.5) * 0.05,
            order: idx + 1,
            arrivalTime: `${7 + Math.floor(idx/2)}:${idx % 2 === 0 ? '00' : '30'}`,
            pickupCount: faker.number.int({min: 1, max: 5}),
            dropoffCount: faker.number.int({min: 1, max: 5}),
        }));

        mockRoutes.push({
            id: `rt-${i}`,
            routeNumber: `RT-${100+i}`,
            routeName: `Route ${100+i} - ${stops[0].stopName} to School`,
            startLocation: stops[0].stopName,
            endLocation: 'School Campus',
            totalDistanceKm: faker.number.float({min: 10, max: 35, fractionDigits: 1}),
            estimatedTimeMinutes: faker.number.int({min: 45, max: 90}),
            stops,
            isActive: true,
            assignedVehicleId: mockVehicles[i-1]?.id,
            vehicleNumber: mockVehicles[i-1]?.vehicleNumber
        });
    }

    // Drivers
    for (let i = 1; i <= 20; i++) {
        mockDrivers.push({
            id: `drv-${i}`,
            userId: `user-drv-${i}`,
            user: {
                id: `user-drv-${i}`,
                username: `driver${i}`,
                email: faker.internet.email(),
                role: 'Driver' as any,
                status: 'active' as any,
                lastLogin: null,
                failedLoginAttempts: 0,
                lockoutUntil: null,
                profile: {
                    fullName: faker.person.fullName(),
                    photoUrl: faker.image.avatar(),
                    phone: faker.phone.number(),
                    address: faker.location.streetAddress(),
                    dateOfBirth: '1985-01-01',
                }
            },
            licenseNumber: `DL-${faker.string.alphanumeric(12).toUpperCase()}`,
            licenseExpiryDate: faker.date.future().toISOString().split('T')[0],
            experienceYears: faker.number.int({min: 2, max: 15}),
            rating: faker.number.float({min: 3.5, max: 5.0, fractionDigits: 1}),
            status: 'active',
            assignedRouteId: i <= 10 ? mockRoutes[i-1].id : undefined,
            routeName: i <= 10 ? mockRoutes[i-1].routeName : undefined,
        });
    }
};

// API Functions

export const getVehicles = async (): Promise<Vehicle[]> => {
    generateMockData();
    await delay(500);
    return [...mockVehicles];
};

export const getRoutes = async (): Promise<TransportRoute[]> => {
    generateMockData();
    await delay(500);
    return [...mockRoutes];
};

export const getDrivers = async (): Promise<Driver[]> => {
    generateMockData();
    await delay(500);
    return [...mockDrivers];
};

export const getAnalytics = async (): Promise<TransportAnalyticsData> => {
    generateMockData();
    await delay(600);
    return {
        totalVehicles: mockVehicles.length,
        activeRoutes: mockRoutes.filter(r => r.isActive).length,
        studentsUsingTransport: 450,
        monthlyFuelCost: 125000,
        avgMaintenanceCost: 15000,
        onTimePerformance: 94,
        vehiclesInMaintenance: mockVehicles.filter(v => v.status === VehicleStatus.MAINTENANCE).length
    };
};

// Simulated real-time updates
export const getLiveVehiclePositions = async (): Promise<Vehicle[]> => {
    generateMockData();
    // Update positions slightly to simulate movement
    mockVehicles = mockVehicles.map(v => {
        if (v.status === VehicleStatus.ACTIVE && v.currentLocation) {
            return {
                ...v,
                currentLocation: {
                    lat: v.currentLocation.lat + (Math.random() - 0.5) * 0.001,
                    lng: v.currentLocation.lng + (Math.random() - 0.5) * 0.001,
                },
                currentSpeed: faker.number.int({min: 20, max: 60}),
            };
        }
        return v;
    });
    return [...mockVehicles];
};
