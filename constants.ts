import { Appointment, Vendor, Client, ScheduleItem, AnalyticsData, Service, VendorAppointment } from './types';

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    period: 'Today',
    time: '10:00 AM - 11:00 AM',
    service: 'Haircut',
    provider: 'Sarah',
    image: 'https://picsum.photos/seed/salon/200/200',
  },
  {
    id: '2',
    period: 'Tomorrow',
    time: '2:00 PM - 3:00 PM',
    service: 'Manicure',
    provider: 'Emily',
    image: 'https://picsum.photos/seed/manicure/200/200',
  },
  {
    id: '3',
    period: 'Next Week',
    time: '11:00 AM - 12:00 PM',
    service: 'Facial',
    provider: 'Olivia',
    image: 'https://picsum.photos/seed/facial/200/200',
  },
];

const MOCK_SERVICES: Service[] = [
    { id: 's1', name: 'Haircut', duration: 60 },
    { id: 's2', name: 'Manicure', duration: 45 },
    { id: 's3', name: 'Facial', duration: 75 },
    { id: 's4', name: 'Massage', duration: 60 },
];

export const MOCK_VENDORS: Vendor[] = [
    {
        id: 'vendor-1',
        name: 'The Style Bar',
        type: 'Hair Stylist',
        description: 'Discover the best salons in your area.',
        rating: 4.8,
        reviews: 120,
        image: 'https://i.imgur.com/gikx6pX.png',
        about: 'Sophia is a professional hair stylist with over 10 years of experience. She specializes in modern haircuts, coloring, and styling for all hair types. Her salon offers a relaxing and friendly atmosphere where clients can feel pampered and leave looking their best.',
        contact: {
            phone: '(555) 123-4567',
            email: 'sophia.salon@email.com',
            address: '123 Main St, Anytown'
        },
        services: [MOCK_SERVICES[0], MOCK_SERVICES[2]],
        availability: {
            sunday: null,
            monday: { start: '09:00', end: '17:00' },
            tuesday: { start: '09:00', end: '17:00' },
            wednesday: { start: '09:00', end: '17:00' },
            thursday: { start: '10:00', end: '19:00' },
            friday: { start: '10:00', end: '19:00' },
            saturday: { start: '09:00', end: '15:00' },
        }
    },
    {
        id: 'vendor-2',
        name: 'Relax & Rejuvenate',
        type: 'Spa',
        description: 'Find your zen with top-rated spas.',
        rating: 4.9,
        reviews: 250,
        image: 'https://picsum.photos/seed/spa/400/300',
        about: 'A luxurious spa dedicated to providing a tranquil escape from the everyday. We offer a wide range of services including massages, facials, and body treatments designed to rejuvenate your mind, body, and soul.',
        contact: {
            phone: '(555) 987-6543',
            email: 'relax.spa@email.com',
            address: '456 Oak Ave, Anytown'
        },
        services: [MOCK_SERVICES[1], MOCK_SERVICES[3]],
        availability: {
            sunday: { start: '11:00', end: '16:00' },
            monday: null,
            tuesday: { start: '10:00', end: '18:00' },
            wednesday: { start: '10:00', end: '18:00' },
            thursday: { start: '10:00', end: '18:00' },
            friday: { start: '10:00', end: '20:00' },
            saturday: { start: '10:00', end: '20:00' },
        }
    }
];

// Mocking booked slots for 'The Style Bar' (vendor-1)
// Format: YYYY-MM-DDTHH:mm
export const MOCK_BOOKED_SLOTS: { [vendorId: string]: string[] } = {
    'vendor-1': [
        // Today
        new Date().toISOString().split('T')[0] + 'T10:00',
        new Date().toISOString().split('T')[0] + 'T14:00',
        // Tomorrow
        new Date(Date.now() + 86400000).toISOString().split('T')[0] + 'T11:00',
    ]
};

export const MOCK_VENDOR_APPOINTMENTS: VendorAppointment[] = [
  {
    id: 'va1',
    date: new Date().toISOString().split('T')[0], // Today
    time: '10:00 AM - 11:00 AM',
    service: 'Haircut',
    clientName: 'Sarah Johnson',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    status: 'Confirmed',
  },
  {
    id: 'va2',
    date: new Date().toISOString().split('T')[0], // Today
    time: '1:00 PM - 2:00 PM',
    service: 'Manicure',
    clientName: 'Emily White',
    avatar: 'https://i.pravatar.cc/150?u=emily',
    status: 'Confirmed',
  },
  {
    id: 'va3',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    time: '11:00 AM - 12:00 PM',
    service: 'Facial',
    clientName: 'Jessica Green',
    avatar: 'https://i.pravatar.cc/150?u=jessica',
    status: 'Confirmed',
  },
  {
    id: 'va4',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    time: '2:00 PM - 2:45 PM',
    service: 'Manicure',
    clientName: 'Olivia Davis',
    avatar: 'https://i.pravatar.cc/150?u=olivia',
    status: 'Pending',
  },
  {
    id: 'va5',
    date: new Date(Date.now() + 172800000).toISOString().split('T')[0], // Day after tomorrow
    time: '09:00 AM - 10:00 AM',
    service: 'Haircut',
    clientName: 'Liam Smith',
    avatar: 'https://i.pravatar.cc/150?u=liam',
    status: 'Confirmed',
  }
];


export const MOCK_DASHBOARD_DATA = {
    upcomingBookings: 3,
    revenueSummary: 150,
};

export const MOCK_SCHEDULE: ScheduleItem[] = [
    { id: '1', clientName: 'Sarah', service: 'Haircut', time: '10:00 AM - 11:00 AM', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    { id: '2', clientName: 'Emily', service: 'Manicure', time: '1:00 PM - 2:00 PM', avatar: 'https://i.pravatar.cc/150?u=emily' },
    { id: '3', clientName: 'Jessica', service: 'Facial', time: '3:00 PM - 4:00 PM', avatar: 'https://i.pravatar.cc/150?u=jessica' },
];

export const MOCK_CLIENTS: Client[] = [
    { id: '1', name: 'Olivia Davis', avatar: 'https://i.pravatar.cc/150?u=olivia', bookings: 3, lastVisit: '2023-10-28', lastService: 'Massage' },
    { id: '2', name: 'Liam Smith', avatar: 'https://i.pravatar.cc/150?u=liam', bookings: 5, lastVisit: '2023-10-25', lastService: 'Haircut' },
    { id: '3', name: 'Sophia Miller', avatar: 'https://i.pravatar.cc/150?u=sophia', bookings: 1, lastVisit: '2023-10-22', lastService: 'Manicure' },
    { id: '4', name: 'Noah Johnson', avatar: 'https://i.pravatar.cc/150?u=noah', bookings: 8, lastVisit: '2023-10-20', lastService: 'Facial' },
];

export const MOCK_ANALYTICS: { [key: string]: AnalyticsData } = {
    daily: {
        totalBookings: 12,
        revenue: 850,
        bookingsOverTime: [
            { name: 'Mon', bookings: 50 },
            { name: 'Tue', bookings: 60 },
            { name: 'Wed', bookings: 80 },
            { name: 'Thu', bookings: 75 },
            { name: 'Fri', bookings: 110 },
            { name: 'Sat', bookings: 130 },
            { name: 'Sun', bookings: 140 },
        ],
        popularServices: [
            { name: 'Haircut', value: 45 },
            { name: 'Manicure', value: 30 },
            { name: 'Facial', value: 15 },
            { name: 'Other', value: 10 },
        ]
    },
    weekly: {
        totalBookings: 84,
        revenue: 5950,
        bookingsOverTime: [
            { name: 'W1', bookings: 400 },
            { name: 'W2', bookings: 550 },
            { name: 'W3', bookings: 500 },
            { name: 'W4', bookings: 620 },
        ],
        popularServices: [
            { name: 'Haircut', value: 50 },
            { name: 'Manicure', value: 25 },
            { name: 'Facial', value: 15 },
            { name: 'Other', value: 10 },
        ]
    },
    monthly: {
        totalBookings: 350,
        revenue: 24000,
        bookingsOverTime: [
            { name: 'Jan', bookings: 2000 }, { name: 'Feb', bookings: 2200 }, { name: 'Mar', bookings: 2500 },
            { name: 'Apr', bookings: 2300 }, { name: 'May', bookings: 2700 }, { name: 'Jun', bookings: 3000 },
        ],
        popularServices: [
            { name: 'Haircut', value: 40 },
            { name: 'Manicure', value: 28 },
            { name: 'Facial', value: 20 },
            { name: 'Other', value: 12 },
        ]
    },
    annually: {
        totalBookings: 4200,
        revenue: 288000,
        bookingsOverTime: [
            { name: '2021', bookings: 20000 },
            { name: '2022', bookings: 25000 },
            { name: '2023', bookings: 32000 },
        ],
        popularServices: [
            { name: 'Haircut', value: 42 },
            { name: 'Manicure', value: 31 },
            { name: 'Facial', value: 18 },
            { name: 'Other', value: 9 },
        ]
    }
};