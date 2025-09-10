
import React, { useState, useMemo } from 'react';
import type { RoomInfo } from '../types';
import { ROOM_DETAILS, ALL_AMENITIES, getSeasonalPrice } from '../constants';
import { UsersIcon, StarIcon as SolidStarIcon, SearchIcon, XMarkIcon, ChevronDownIcon, MapPinIcon, CheckCircleIcon } from '../components/icons';
import StarRating from '../components/shared/StarRating';
import ImageWithLoader from '../components/shared/ImageWithLoader';

interface RoomsPageProps {
    onSelectRoom: (room: RoomInfo) => void;
}

interface Filters {
    searchTerm: string;
    maxPrice: number;
    starRating: number;
    amenities: string[];
}

const getReviewLabel = (score: number) => {
    if (score >= 9.5) return 'Exceptional';
    if (score >= 9.0) return 'Superb';
    if (score >= 8.5) return 'Very Good';
    if (score >= 8.0) return 'Good';
    return 'Pleasant';
};

const MapPlaceholder: React.FC = () => (
    <div 
        className="bg-gray-300 rounded-lg shadow-md h-64 w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/image/map-placeholder.jpg')" }}
    >
        <div className="text-center p-4 bg-black/40 rounded-lg backdrop-blur-sm">
            <MapPinIcon className="mx-auto h-10 w-10 text-white" />
            <p className="mt-2 text-sm font-semibold text-white">Interactive Map View</p>
        </div>
    </div>
);


const RoomCard: React.FC<{ room: RoomInfo; onSelect: () => void; }> = ({ room, onSelect }) => {
    const price = getSeasonalPrice(new Date().toISOString(), room.capacity);
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
            <div className="relative overflow-hidden h-56">
                <ImageWithLoader src={room.imageUrls[0]} className="w-full h-full transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-black/50 text-white text-xs font-bold py-1 px-3 rounded-full backdrop-blur-sm">{room.shortName}</div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
                <StarRating rating={room.starRating} />
                
                <div className="mt-3 space-y-1">
                    {room.amenities.slice(0, 4).map(amenity => (
                        <div key={amenity} className="flex items-center gap-2">
                            <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-gray-600 truncate" title={amenity}>{amenity}</span>
                        </div>
                    ))}
                </div>

                <h3 className="text-xl font-bold text-gray-800 mt-3">{room.name}</h3>

                <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                    <div className="bg-primary text-white font-bold text-xs w-8 h-8 flex items-center justify-center rounded-md">{room.reviewScore.toFixed(1)}</div>
                    <p><span className="font-semibold">{getReviewLabel(room.reviewScore)}</span> &middot; {room.reviewCount} reviews</p>
                </div>
                
                <p className="text-gray-600 mt-4 text-sm line-clamp-2 flex-grow">{room.description}</p>
                
                <div className="mt-5 flex justify-between items-center">
                    <p className="text-xl font-bold text-gray-800">₱{price.toLocaleString()}<span className="text-sm font-normal text-gray-600">/night</span></p>
                    <button 
                        onClick={onSelect}
                        className="bg-primary text-white font-semibold py-2 px-4 rounded-md hover:bg-primary-dark transition-colors text-sm"
                    >
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
}

const FilterSidebar: React.FC<{ filters: Filters, onFilterChange: (filters: Partial<Filters>) => void, onReset: () => void }> = ({ filters, onFilterChange, onReset }) => {
    
    const handleAmenityChange = (amenityName: string) => {
        const newAmenities = filters.amenities.includes(amenityName)
            ? filters.amenities.filter(a => a !== amenityName)
            : [...filters.amenities, amenityName];
        onFilterChange({ amenities: newAmenities });
    };

    return (
        <aside className="bg-white p-6 rounded-lg shadow-md h-fit sticky top-24">
            <div className="flex justify-between items-center border-b pb-4 mb-4">
                 <h2 className="text-xl font-bold text-gray-800">Filters</h2>
                 <button onClick={onReset} className="text-sm font-semibold text-primary hover:underline">Reset</button>
            </div>
           
            <div className="space-y-6">
                {/* Search */}
                <div>
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Search by name</label>
                    <div className="relative">
                        <SearchIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                        <input 
                            type="text" 
                            id="search" 
                            placeholder="e.g. Executive King"
                            value={filters.searchTerm}
                            onChange={(e) => onFilterChange({ searchTerm: e.target.value })}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>

                {/* Price */}
                <div>
                     <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
                     <input
                        type="range"
                        min="8000"
                        max="30000"
                        step="500"
                        id="price"
                        value={filters.maxPrice}
                        onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="text-right text-sm text-gray-600 mt-1">
                        Up to <span className="font-bold">₱{filters.maxPrice.toLocaleString()}</span>
                    </div>
                </div>

                {/* Star Rating */}
                <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Star Rating</h3>
                    <div className="flex justify-between items-center gap-1">
                        {[1, 2, 3, 4, 5].map(rating => (
                            <button
                                key={rating}
                                onClick={() => onFilterChange({ starRating: filters.starRating === rating ? 0 : rating })}
                                className={`flex-1 flex items-center justify-center gap-1 py-2 border rounded-md text-sm transition-colors ${filters.starRating >= rating ? 'bg-primary text-white border-primary' : 'bg-white hover:bg-gray-100'}`}
                            >
                                {rating} <SolidStarIcon className="w-4 h-4" />
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* Amenities */}
                <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Amenities</h3>
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                        {ALL_AMENITIES.map(amenity => (
                            <label key={amenity.name} className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={filters.amenities.includes(amenity.name)}
                                    onChange={() => handleAmenityChange(amenity.name)}
                                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                />
                                <span className="text-gray-700 text-sm">{amenity.name}</span>
                            </label>
                        ))}
                    </div>
                </div>

            </div>
        </aside>
    );
};

const RoomsPage: React.FC<RoomsPageProps> = ({ onSelectRoom }) => {
    const initialFilters: Filters = {
        searchTerm: '',
        maxPrice: 30000,
        starRating: 0,
        amenities: [],
    };

    const [filters, setFilters] = useState<Filters>(initialFilters);
    const [isFilterVisible, setIsFilterVisible] = useState(false);

    const handleFilterChange = (newFilters: Partial<Filters>) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    const filteredRooms = useMemo(() => {
        const today = new Date().toISOString();
        return ROOM_DETAILS.filter(room => {
            const currentPrice = getSeasonalPrice(today, room.capacity);
            if (filters.searchTerm && !room.name.toLowerCase().includes(filters.searchTerm.toLowerCase())) {
                return false;
            }
            if (currentPrice > filters.maxPrice) {
                return false;
            }
            if (filters.starRating > 0 && room.starRating < filters.starRating) {
                return false;
            }
            if (filters.amenities.length > 0 && !filters.amenities.every(amenity => room.amenities.includes(amenity))) {
                return false;
            }
            return true;
        });
    }, [filters]);

    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 py-12">
                <div className="md:hidden mb-4">
                    <button
                        onClick={() => setIsFilterVisible(!isFilterVisible)}
                        className="w-full flex justify-between items-center bg-white p-4 rounded-lg shadow-md text-lg font-semibold text-gray-800"
                        aria-expanded={isFilterVisible}
                        aria-controls="filter-sidebar"
                    >
                        <span>{isFilterVisible ? 'Hide Filters' : 'Show Filters'}</span>
                        <ChevronDownIcon className={`w-6 h-6 transition-transform ${isFilterVisible ? 'rotate-180' : ''}`} />
                    </button>
                </div>
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-full md:w-80 lg:w-96 flex-shrink-0 space-y-6">
                        <MapPlaceholder />
                        <div id="filter-sidebar" className={`${isFilterVisible ? 'block' : 'hidden'} md:block w-full`}>
                            <FilterSidebar 
                                filters={filters} 
                                onFilterChange={handleFilterChange}
                                onReset={() => setFilters(initialFilters)}
                            />
                        </div>
                    </div>


                    <main className="flex-1 w-full">
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-gray-800">Our Rooms</h1>
                            <p className="text-gray-600">Showing {filteredRooms.length} of {ROOM_DETAILS.length} rooms</p>
                        </div>
                        {filteredRooms.length > 0 ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
                                {filteredRooms.map(room => (
                                    <RoomCard key={room.id} room={room} onSelect={() => onSelectRoom(room)} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-white rounded-lg shadow-md">
                                <h3 className="text-xl font-semibold">No Rooms Found</h3>
                                <p className="text-gray-500 mt-2">Try adjusting your filters to find the perfect room.</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default RoomsPage;