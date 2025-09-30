export interface Service {
    id: string;
    name: string;
    duration: number; // in minutes
}

export interface Appointment {
  id: string;
  period: 'Today' | 'Tomorrow' | 'Next Week';
  time: string;
  service: string;
  provider: string;
  image: string;
}

export interface VendorAppointment {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // "10:00 AM - 11:00 AM"
  service: string;
  clientName: string;
  avatar: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

export interface Vendor {
  id: string;
  name: string;
  type: string;
  description: string;
  rating: number;
  reviews: number;
  image: string;
  about: string;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  services: Service[];
  availability: {
      [day: string]: { start: string; end: string; } | null; // e.g., 'monday', 'tuesday'
  };
}

export interface Client {
  id: string;
  name: string;
  avatar: string;
  bookings: number;
  lastVisit: string;
  lastService: string;
}

export interface ScheduleItem {
    id: string;
    clientName: string;
    service: string;
    time: string;
    avatar: string;
}

export interface AnalyticsData {
    totalBookings: number;
    revenue: number;
    bookingsOverTime: { name: string; bookings: number }[];
    popularServices: { name:string; value: number}[];
}

export enum View {
    USER,
    VENDOR,
    LANDING,
}