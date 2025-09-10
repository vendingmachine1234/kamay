
import type { RoomInfo } from './types';

// A simple function to simulate seasonal pricing and calculate price per night.
export const getSeasonalPrice = (checkIn: string, capacity: number): number => {
    const checkInDate = new Date(checkIn);
    // Handle invalid date string
    if (isNaN(checkInDate.getTime())) {
        // Fallback to today's date if checkIn is invalid
        const today = new Date();
        checkInDate.setTime(today.getTime());
    }
    const month = checkInDate.getMonth(); // 0 = January, 11 = December

    // Low Season: July, August, September (months 6, 7, 8)
    const isLowSeason = [6, 7, 8].includes(month); 
    // Peak Season: December, January, February (months 11, 0, 1)
    const isPeakSeason = [11, 0, 1].includes(month); 
    // Mid/Regular Season: March, April, May, June, October, November

    if (isLowSeason) {
        return capacity <= 2 ? 1499 : 2499;
    } 
    if (isPeakSeason) {
        return capacity <= 2 ? 2499 : 3399;
    } 
    // Mid Season
    return capacity <= 2 ? 1899 : 2799;
};


export const ROOM_DETAILS: RoomInfo[] = [
  {
    id: 'room-1',
    name: 'Ocean Vista Suite',
    shortName: 'Room 1',
    capacity: 4,
    pricePerNight: 2799,
    description: 'A spacious suite offering breathtaking panoramic views of the ocean. Features a private balcony, a king-sized bed, and a comfortable sofa bed. Perfect for families or small groups seeking luxury and comfort.',
    imageUrls: [
        'https://picsum.photos/seed/ocean-vista/1200/800', 
        'https://picsum.photos/seed/ocean-vista-2/1200/800',
        'https://picsum.photos/seed/ocean-vista-3/1200/800'
    ],
    amenities: ['Ocean View', 'Private Balcony', 'King Bed', 'Sofa Bed', 'Free Wi-Fi', 'Mini Bar', '4K TV'],
    availability: 'available',
    starRating: 5,
    reviewScore: 9.8,
    reviewCount: 212,
  },
  {
    id: 'room-2',
    name: 'Metropolitan Loft',
    shortName: 'Room 2',
    capacity: 4,
    pricePerNight: 2799,
    description: 'A stylish, modern loft in the heart of the city. Floor-to-ceiling windows provide stunning cityscapes. Includes a fully-equipped kitchenette and two queen beds.',
    imageUrls: [
        'https://picsum.photos/seed/metro-loft/1200/800',
        'https://picsum.photos/seed/metro-loft-2/1200/800',
        'https://picsum.photos/seed/metro-loft-3/1200/800'
    ],
    amenities: ['City View', 'Kitchenette', 'Two Queen Beds', 'High-Speed Wi-Fi', 'Smart Home Controls'],
    availability: 'available',
    starRating: 5,
    reviewScore: 9.5,
    reviewCount: 180,
  },
  {
    id: 'room-3',
    name: 'Cozy Garden Retreat',
    shortName: 'Room 3',
    capacity: 2,
    pricePerNight: 1899,
    description: 'A charming room with a private patio overlooking a serene garden. Ideal for couples looking for a quiet and romantic getaway. Features a plush queen-sized bed.',
    imageUrls: [
        'https://picsum.photos/seed/garden-retreat/1200/800',
        'https://picsum.photos/seed/garden-retreat-2/1200/800',
        'https://picsum.photos/seed/garden-retreat-3/1200/800'
    ],
    amenities: ['Garden View', 'Private Patio', 'Queen Bed', 'Free Wi-Fi', 'Coffee Maker'],
    availability: 'few_left',
    starRating: 4,
    reviewScore: 9.2,
    reviewCount: 320,
  },
  {
    id: 'room-4',
    name: 'The Executive King',
    shortName: 'Room 4',
    capacity: 2,
    pricePerNight: 1899,
    description: 'Designed for the business traveler, this room offers a large work desk, ergonomic chair, and high-speed internet. Unwind after a long day in the comfortable king-sized bed.',
    imageUrls: [
        'https://picsum.photos/seed/exec-king/1200/800',
        'https://picsum.photos/seed/exec-king-2/1200/800',
        'https://picsum.photos/seed/exec-king-3/1200/800'
    ],
    amenities: ['Work Desk', 'King Bed', 'High-Speed Wi-Fi', 'Nespresso Machine', 'Iron & Board'],
    availability: 'available',
    starRating: 4,
    reviewScore: 8.8,
    reviewCount: 154,
  },
  {
    id: 'room-5',
    name: 'Family Fun Bunk Room',
    shortName: 'Room 5',
    capacity: 4,
    pricePerNight: 2799,
    description: 'The perfect room for a family adventure! Features a queen bed for parents and a separate bunk bed area for the kids, plus a variety of board games and a gaming console.',
    imageUrls: [
        'https://picsum.photos/seed/family-bunk/1200/800',
        'https://picsum.photos/seed/family-bunk-2/1200/800',
        'https://picsum.photos/seed/family-bunk-3/1200/800'
    ],
    amenities: ['Bunk Beds', 'Queen Bed', 'Gaming Console', 'Free Wi-Fi', 'Microwave'],
    availability: 'sold_out',
    starRating: 4,
    reviewScore: 9.1,
    reviewCount: 250,
  },
  {
    id: 'room-6',
    name: 'The Minimalist Queen',
    shortName: 'Room 6',
    capacity: 2,
    pricePerNight: 1899,
    description: 'A clean, simple, and elegant room for the modern traveler. This room focuses on the essentials, providing a comfortable queen bed and a clutter-free environment.',
    imageUrls: [
        'https://picsum.photos/seed/minimal-queen/1200/800',
        'https://picsum.photos/seed/minimal-queen-2/1200/800',
        'https://picsum.photos/seed/minimal-queen-3/1200/800'
    ],
    amenities: ['Queen Bed', 'Free Wi-Fi', 'Walk-in Shower', 'USB Charging Ports'],
    availability: 'available',
    starRating: 3,
    reviewScore: 8.5,
    reviewCount: 120,
  },
  {
    id: 'room-7',
    name: 'Honeymoon Hideaway',
    shortName: 'Room 7',
    capacity: 2,
    pricePerNight: 1899,
    description: 'The ultimate romantic escape. This luxurious room features a four-poster king bed, a jacuzzi tub for two, and a private balcony with stunning sunset views.',
    imageUrls: [
        'https://picsum.photos/seed/honeymoon/1200/800',
        'https://picsum.photos/seed/honeymoon-2/1200/800',
        'https://picsum.photos/seed/honeymoon-3/1200/800'
    ],
    amenities: ['Sunset View', 'Private Balcony', 'Jacuzzi Tub', 'King Bed', 'Champagne on Arrival'],
    availability: 'few_left',
    starRating: 5,
    reviewScore: 9.9,
    reviewCount: 98,
  },
  {
    id: 'room-8',
    name: 'The Adventurer\'s Basecamp',
    shortName: 'Room 8',
    capacity: 4,
    pricePerNight: 2799,
    description: 'A rustic and comfortable room with two double beds and plenty of space for gear. Located near major hiking trails, it\'s the perfect starting point for your adventures.',
    imageUrls: [
        'https://picsum.photos/seed/basecamp/1200/800',
        'https://picsum.photos/seed/basecamp-2/1200/800',
        'https://picsum.photos/seed/basecamp-3/1200/800'
    ],
    amenities: ['Two Double Beds', 'Gear Storage', 'Boot Dryer', 'Trail Maps Included', 'Pet-Friendly'],
    availability: 'available',
    starRating: 4,
    reviewScore: 8.9,
    reviewCount: 195,
  },
  {
    id: 'room-9',
    name: 'Serenity Studio',
    shortName: 'Room 9',
    capacity: 2,
    pricePerNight: 1899,
    description: 'A peaceful studio designed for relaxation and mindfulness. Features a queen bed, a yoga mat, and aromatherapy diffuser to help you find your inner peace.',
    imageUrls: [
        'https://picsum.photos/seed/serenity/1200/800',
        'https://picsum.photos/seed/serenity-2/1200/800',
        'https://picsum.photos/seed/serenity-3/1200/800'
    ],
    amenities: ['Yoga Mat', 'Aromatherapy', 'Queen Bed', 'Sound Machine', 'Herbal Teas'],
    availability: 'available',
    starRating: 5,
    reviewScore: 9.6,
    reviewCount: 140,
  },
];

export const ROOM_OPTIONS = ROOM_DETAILS.map(room => ({
    id: room.id,
    name: `${room.shortName} - ${room.capacity} guest${room.capacity > 1 ? 's' : ''}`,
    capacity: room.capacity,
}));

// Fix: Add missing constants for property types and amenities used in the FilterSidebar component.
export const PROPERTY_TYPES: string[] = ['Hotel', 'Apartment', 'Resort', 'Villa', 'Cabin'];

const allAmenities = ROOM_DETAILS.flatMap(room => room.amenities);
const uniqueAmenities = [...new Set(allAmenities)].sort();

export const ALL_AMENITIES = uniqueAmenities.map(amenity => ({
    name: amenity,
}));

export const CURATED_AMENITIES = [
  '4K TV', 'Aromatherapy', 'Boot Dryer', 'Bunk Beds', 'Champagne on Arrival',
  'City View', 'Coffee Maker', 'Free Wi-Fi', 'Gaming Console', 'Garden View',
  'Gear Storage', 'Herbal Teas', 'High-Speed Wi-Fi', 'Iron & Board', 'Jacuzzi Tub',
  'King Bed', 'Kitchenette', 'Microwave', 'Mini Bar', 'Nespresso Machine', 'Ocean View',
  'Pet-Friendly', 'Private Balcony', 'Private Patio', 'Queen Bed', 'Smart Home Controls',
  'Sofa Bed', 'Sound Machine', 'Sunset View', 'Trail Maps Included', 'Two Double Beds'
].sort();
