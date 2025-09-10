// Fix: Defined and exported all necessary type definitions.
// This file should only contain type definitions, not constants or functions,
// to prevent circular dependencies and maintain clear code organization.

export type UserRole = 'admin' | 'user';
export type ClientView = 'home' | 'list' | 'details' | 'explore' | 'services' | 'about' | 'rooms' | 'my-bookings';
export type AdminView = 'dashboard' | 'bookings' | 'users' | 'settings' | 'chat';

export interface RoomInfo {
    id: string;
    name: string;
    shortName: string;
    capacity: number;
    pricePerNight: number;
    description: string;
    imageUrls: string[];
    amenities: string[];
    availability: 'available' | 'few_left' | 'sold_out';
    starRating: number;
    reviewScore: number;
    reviewCount: number;
}

export interface SearchCriteria {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    roomSelection: string;
}

export interface BookingDetails {
    guestName: string;
    email: string;
    contactNumber: string;
    roomId: string;
    price: number;
    checkIn: string;
    checkOut: string;
    status: 'pending' | 'confirmed' | 'reserved' | 'cancelled';
}

export interface SignupDetails {
    userName: string;
    email: string;
    avatar: string;
}

export interface BookingActivity {
    id: string;
    timestamp: Date;
    type: 'booking';
    details: BookingDetails;
    description: string;
}

export interface SignupActivity {
    id: string;
    timestamp: Date;
    type: 'signup';
    details: SignupDetails;
    description: string;
}

export type Activity = BookingActivity | SignupActivity;

export interface Destination {
    name: string;
    image: string;
}

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}
