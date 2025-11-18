import { faker } from 'https://cdn.skypack.dev/@faker-js/faker';
import {
    UserRole,
    DashboardLayoutResponse,
    DashboardWidget,
} from '../types';

const getSchoolAdminDashboard = (): DashboardLayoutResponse => {
    const widgets: DashboardWidget[] = [
        {
            id: 'kpi-students',
            name: 'Total Students',
            type: 'kpi_card',
            position: { x: 0, y: 0, w: 3, h: 2 },
            data: {
                value: '1,250',
                change: '+12 last month',
                trend: 'up',
                icon: 'users',
                color: 'blue'
            }
        },
        {
            id: 'kpi-fees',
            name: 'Fee Collection (This Month)',
            type: 'kpi_card',
            position: { x: 3, y: 0, w: 3, h: 2 },
            data: {
                value: '₹45,67,890',
                change: '85% of target',
                trend: 'up',
                icon: 'dollar-sign',
                color: 'green'
            }
        },
        {
            id: 'kpi-attendance',
            name: 'Today\'s Attendance',
            type: 'kpi_card',
            position: { x: 6, y: 0, w: 3, h: 2 },
            data: {
                value: '96.5%',
                change: '-0.5% vs yesterday',
                trend: 'down',
                icon: 'check-circle',
                color: 'purple'
            }
        },
        {
            id: 'kpi-at-risk',
            name: 'At-Risk Students',
            type: 'kpi_card',
            position: { x: 9, y: 0, w: 3, h: 2 },
            data: {
                value: '18',
                change: '3 new this week',
                trend: 'down',
                icon: 'alert-triangle',
                color: 'yellow'
            }
        },
        {
            id: 'chart-attendance',
            name: 'Attendance Distribution',
            type: 'chart',
            position: { x: 0, y: 2, w: 4, h: 4 },
            data: {
                type: 'donut',
                labels: ['Present', 'Absent', 'On Leave'],
                datasets: [{
                    label: 'Attendance',
                    data: [1206, 30, 14],
                    colors: ['#34d399', '#f87171', '#fbbf24']
                }]
            }
        },
        {
            id: 'chart-fees',
            name: 'Fee Collection Analysis',
            type: 'chart',
            position: { x: 4, y: 2, w: 8, h: 4 },
            data: {
                type: 'bar',
                labels: ['September', 'October', 'November'],
                datasets: [
                    {
                        label: 'Collected',
                        data: [42, 48, 45.6],
                        colors: ['#60a5fa']
                    },
                    {
                        label: 'Outstanding',
                        data: [8, 5, 7.4],
                        colors: ['#f87171']
                    }
                ]
            }
        },
        {
            id: 'table-defaulters',
            name: 'Top Fee Defaulters',
            type: 'table',
            position: { x: 0, y: 6, w: 6, h: 5 },
            data: {
                headers: ['Student Name', 'Class', 'Amount Due'],
                rows: Array.from({ length: 5 }, () => {
                    const firstName = faker.person.firstName();
                    const lastName = faker.person.lastName();
                    return {
                        name: `${firstName} ${lastName}`,
                        class: `Grade ${faker.number.int({ min: 8, max: 12 })}-${faker.helpers.arrayElement(['A', 'B', 'C'])}`,
                        amount: `₹${faker.number.int({ min: 5000, max: 25000 }).toLocaleString('en-IN')}`
                    };
                })
            }
        },
        {
            id: 'quick-actions',
            name: 'Quick Actions',
            type: 'quick_action',
            position: { x: 6, y: 6, w: 3, h: 5 },
            data: [
                { label: 'New Admission', icon: 'user', action: 'navigate:students/register' },
                { label: 'Send Announcement', icon: 'megaphone', action: 'open:announcement-modal' },
                { label: 'Collect Fees', icon: 'receipt', action: 'navigate:finance/collection' },
                { label: 'Add Staff', icon: 'file-plus', action: 'navigate:hr/add' },
            ]
        },
        {
            id: 'system-alerts',
            name: 'System Alerts',
            type: 'alert',
            position: { x: 9, y: 6, w: 3, h: 5 },
            data: [
                { id: 'alert-1', severity: 'critical', title: 'Database Backup Failed', message: 'Last night\'s backup failed. Please investigate immediately.' },
                { id: 'alert-2', severity: 'warning', title: 'Low SMS Credits', message: 'SMS gateway credits are running low. Please recharge.' },
            ]
        }
    ];
    return { widgets };
};

export const getDashboardLayout = async (role: UserRole): Promise<DashboardLayoutResponse> => {
    // In a real app, you'd fetch this from a DB and merge with user customizations
    switch (role) {
        case UserRole.SCHOOL_ADMIN:
        case UserRole.SUPER_ADMIN:
            return getSchoolAdminDashboard();
        // Add cases for other roles to return different layouts
        case UserRole.TEACHER:
             // A teacher might see their class attendance, upcoming periods, pending leave requests
             return { widgets: [] };
        case UserRole.STUDENT:
             // A student might see their timetable, upcoming exams, homework, library dues
             return { widgets: [] };
        default:
            return { widgets: [] };
    }
};