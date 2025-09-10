import React from 'react';
import type { RoomInfo, SearchCriteria } from '../types';
import RoomResultCard from '../components/hotel/RoomResultCard';
import { BackIcon } from '../components/icons';

interface HotelListPageProps {
    criteria: SearchCriteria;
    rooms: RoomInfo[];
    onSelectRoom: (room: RoomInfo) => void;
    onNavigateHome: () => void;
    isSearching: boolean;
}

const HotelListPage: React.FC<HotelListPageProps> = ({ criteria, rooms, onSelectRoom, onNavigateHome, isSearching }) => {

    const renderContent = () => {
        if (isSearching) {
            return (
                <div className="flex flex-col items-center justify-center py-16 bg-white rounded-lg shadow-md">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
                    <p className="text-lg font-semibold text-gray-700 mt-4">Finding your perfect stay...</p>
                </div>
            );
        }
        
        if (rooms.length > 0) {
            return (
                <div className="space-y-6">
                    {rooms.map((room) => (
                        <RoomResultCard
                            key={room.id}
                            room={room}
                            onSelect={onSelectRoom}
                            checkInDate={criteria.checkIn}
                        />
                    ))}
                </div>
            );
        }
        return (
            <div className="text-center py-16 bg-white rounded-lg shadow-md">
                <h3 className="text-xl font-semibold">No Rooms Found</h3>
                <p className="text-gray-500 mt-2">We couldn't find any rooms matching your criteria. Please try a different search.</p>
            </div>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <button onClick={onNavigateHome} className="flex items-center gap-2 text-primary font-semibold mb-4 hover:underline">
                        <BackIcon className="w-5 h-5" />
                        New Search
                    </button>
                    <h1 className="text-3xl font-bold text-gray-800">Your Search Results</h1>
                    <p className="text-gray-600 mt-1">
                        Showing results for "{criteria.roomSelection}".
                    </p>
                </div>

                <div className="w-full">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default HotelListPage;