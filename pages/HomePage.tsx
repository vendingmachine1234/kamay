import React, { useState, useRef } from 'react';
import type { SearchCriteria, Destination } from '../types';
import SearchBar from '../components/search/SearchBar';
import { PencilIcon } from '../components/icons';
import ImageWithLoader from '../components/shared/ImageWithLoader';

interface HomePageProps {
    onSearch: (criteria: SearchCriteria) => void;
    destinations: Destination[];
    onDestinationImageChange: (index: number, newImageUrl: string) => void;
    heroImageUrl: string;
    onHeroImageChange: (newImageUrl: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onSearch, destinations, onDestinationImageChange, heroImageUrl, onHeroImageChange }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [editingTarget, setEditingTarget] = useState<'destination' | 'hero' | null>(null);

    const handleDestinationCardClick = (index: number) => {
        setEditingIndex(index);
        setEditingTarget('destination');
        fileInputRef.current?.click();
    };

    const handleHeroEditClick = () => {
        setEditingTarget('hero');
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !editingTarget) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result as string;
            
            if (editingTarget === 'destination' && editingIndex !== null) {
                onDestinationImageChange(editingIndex, base64String);
            } else if (editingTarget === 'hero') {
                onHeroImageChange(base64String);
            }

            // Reset state
            setEditingIndex(null);
            setEditingTarget(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        };
        reader.readAsDataURL(file);
    };


    return (
        <div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/gif, image/webp"
                style={{ display: 'none' }}
                aria-hidden="true"
            />
            <div className="relative h-96 group">
                <ImageWithLoader
                    src={heroImageUrl}
                    className="absolute inset-0 w-full h-full"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white text-center p-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Stay</h1>
                    <p className="text-base sm:text-lg md:text-xl max-w-2xl">Search and book from our exclusive collection of rooms.</p>
                </div>
                 <button 
                    onClick={handleHeroEditClick}
                    className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    title="Change background image"
                    aria-label="Change background image"
                >
                    <PencilIcon className="h-5 w-5" />
                </button>
            </div>

            <div className="relative px-4 -mt-24 z-10">
                <div className="max-w-5xl mx-auto">
                    <SearchBar onSearch={onSearch} />
                </div>
            </div>

            <div className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-3xl font-bold mb-8 text-gray-800">Trending Destinations</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {destinations.map((dest, index) => (
                        <div 
                            key={dest.name} 
                            className="relative rounded-lg overflow-hidden shadow-lg group transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
                            onClick={() => handleDestinationCardClick(index)}
                            title="Click to change image"
                        >
                            <ImageWithLoader src={dest.image} className="w-full h-72" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent group-hover:bg-black/40 transition-colors"></div>
                             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <PencilIcon className="h-8 w-8 text-white" />
                            </div>
                            <div className="absolute bottom-0 left-0 p-4">
                                <h3 className="text-white text-xl font-bold">{dest.name.split(',')[0]}</h3>
                                {dest.name.split(',')[1] && <p className="text-white text-sm">{dest.name.split(',')[1]}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;