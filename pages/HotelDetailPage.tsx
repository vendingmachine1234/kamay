
import React, { useState, useEffect, useMemo } from 'react';
// Fix: Import ClientView from types.ts to use the global type definition, resolving a type conflict.
import type { RoomInfo, BookingDetails, SearchCriteria, ClientView } from '../types';
import BookingModal from '../components/booking/BookingModal';
import { BackIcon, MapPinIcon, CheckCircleIcon, UsersIcon } from '../components/icons';
import { getSeasonalPrice } from '../constants';
import ImageWithLoader from '../components/shared/ImageWithLoader';

// Fix: Removed local ClientView type which was incomplete and causing a type mismatch.
// The global ClientView type is now imported from '../types'.

interface HotelDetailPageProps {
    room: RoomInfo;
    onBack: () => void;
    onBookingConfirmed: (details: Omit<BookingDetails, 'status'>) => void;
    userName: string | null;
    onOpenAuthModal: () => void;
    searchCriteria: SearchCriteria | null;
    previousView: ClientView | null;
}

const AmenityItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md">
        <CheckCircleIcon className="w-5 h-5 text-primary" />
        <span className="text-black">{children}</span>
    </div>
);

const HotelDetailPage: React.FC<HotelDetailPageProps> = ({ room, onBack, onBookingConfirmed, userName, onOpenAuthModal, searchCriteria, previousView }) => {
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [mainImage, setMainImage] = useState(room.imageUrls[0]);

    useEffect(() => {
        if (room && room.imageUrls.length > 0) {
            setMainImage(room.imageUrls[0]);
        }
    }, [room]);

    const backButtonText = useMemo(() => {
        if (previousView === 'rooms') {
            return 'Back';
        }
        if (previousView === 'my-bookings') {
            return 'Back to My Bookings';
        }
        return 'Back to result';
    }, [previousView]);

    const checkInDate = searchCriteria?.checkIn || new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const checkOutDate = searchCriteria?.checkOut || tomorrow.toISOString().split('T')[0];

    const seasonalPrice = getSeasonalPrice(checkInDate, room.capacity);

    const handleBookNow = () => {
        if (room.availability === 'sold_out') {
            return;
        }

        if (!userName) {
            onOpenAuthModal();
        } else {
            setIsBookingOpen(true);
        }
    };
    
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-8">
                <button onClick={onBack} className="flex items-center gap-2 text-primary font-semibold mb-6 hover:underline">
                    <BackIcon className="w-5 h-5" />
                    {backButtonText}
                </button>

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 mt-2">{room.name}</h1>
                        <div className="flex items-center gap-2 mt-2 text-gray-600">
                            <UsersIcon className="w-5 h-5 text-primary" />
                            <span>Up to {room.capacity} guests</span>
                        </div>
                    </div>
                    <div className="text-left md:text-right mt-4 md:mt-0">
                        <p className="text-2xl font-bold text-gray-800">₱{seasonalPrice}<span className="text-base font-normal">/night</span></p>
                    </div>
                </div>

                {/* Image Gallery */}
                 <div className="mb-8">
                    <div className="mb-4 overflow-hidden rounded-lg shadow-lg">
                        <ImageWithLoader src={mainImage} className="w-full h-auto max-h-[500px]" />
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                        {room.imageUrls.map((url, index) => (
                            <div key={index} className="cursor-pointer overflow-hidden rounded-md" onClick={() => setMainImage(url)}>
                                <ImageWithLoader 
                                    src={url} 
                                    className={`w-full h-full ${mainImage === url ? 'ring-4 ring-primary ring-offset-2' : 'hover:opacity-80'}`}
                                />
                            </div>
                        ))}
                    </div>
                 </div>

                {/* Main Content */}
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-3/5">
                        {/* Description */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold border-b pb-2 mb-4 text-gray-800">About this room</h2>
                            <p className="text-gray-700 whitespace-pre-line">{room.description}</p>
                        </div>
                        
                        {/* Amenities */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold border-b pb-2 mb-4 text-gray-800">What this place offers</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {room.amenities.map(amenity => <AmenityItem key={amenity}>{amenity}</AmenityItem>)}
                            </div>
                        </div>
                    </div>
                    
                    <div className="w-full lg:w-2/5 space-y-8">
                         {/* Booking Card */}
                        <div className="bg-gray-50 p-6 rounded-lg shadow-md sticky top-24">
                            <h3 className="text-xl font-bold mb-4">Book your stay</h3>
                            <p className="text-3xl font-bold text-gray-800">₱{seasonalPrice}<span className="text-base font-normal text-gray-600">/night</span></p>
                            <p className="text-sm text-gray-500 mt-1">Total price for your stay</p>
                            
                            <button 
                                onClick={handleBookNow} 
                                className={`w-full mt-6 text-white font-bold py-3 px-4 rounded-lg transition-colors ${room.availability === 'sold_out' ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary hover:bg-primary-dark'}`}
                                disabled={room.availability === 'sold_out'}
                            >
                                {room.availability === 'sold_out' ? 'Sold Out' : 'Book Now'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {isBookingOpen && (
                <BookingModal
                    room={room}
                    onClose={() => setIsBookingOpen(false)}
                    onBookingConfirmed={onBookingConfirmed}
                    userName={userName}
                    checkInDate={checkInDate}
                    checkOutDate={checkOutDate}
                />
            )}
        </div>
    );
};

export default HotelDetailPage;