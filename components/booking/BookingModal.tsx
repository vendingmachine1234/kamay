
import React, { useState, useEffect } from 'react';
import type { RoomInfo, BookingDetails } from '../../types';
import { XMarkIcon, UsersIcon, PhoneIcon } from '../icons';
import { getSeasonalPrice } from '../../constants';

interface BookingModalProps {
    room: RoomInfo;
    onClose: () => void;
    onBookingConfirmed: (details: Omit<BookingDetails, 'status'>) => void;
    userName: string | null;
    checkInDate: string;
    checkOutDate: string;
}

const FormInput: React.FC<{ id: string, label: string, type: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, required?: boolean, icon: React.ReactNode, readOnly?: boolean }> = ({ id, label, type, value, onChange, required, icon, readOnly }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                {icon}
            </div>
            <input 
                type={type} 
                id={id} 
                value={value} 
                onChange={onChange} 
                className={`block w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5 ${readOnly ? 'bg-gray-100 cursor-not-allowed' : ''}`} 
                required={required} 
                readOnly={readOnly}
            />
        </div>
    </div>
);


const BookingModal: React.FC<BookingModalProps> = ({ room, onClose, onBookingConfirmed, userName, checkInDate, checkOutDate }) => {
    const [step, setStep] = useState(1);
    const [guestName, setGuestName] = useState(userName || '');
    const [contactNumber, setContactNumber] = useState('');
    
    const calculateTotalPrice = () => {
        if (!checkInDate || !checkOutDate) {
            // Default to 1 night price if dates are not available
            return getSeasonalPrice(new Date().toISOString().split('T')[0], room.capacity);
        }
        const oneDay = 24 * 60 * 60 * 1000;
        const startDate = new Date(checkInDate);
        const endDate = new Date(checkOutDate);

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || endDate <= startDate) {
            // Handle invalid dates, default to 1 night.
            return getSeasonalPrice(checkInDate, room.capacity);
        }

        const diffDays = Math.round(Math.abs((startDate.getTime() - endDate.getTime()) / oneDay));
        const nights = diffDays > 0 ? diffDays : 1;
        const pricePerNight = getSeasonalPrice(checkInDate, room.capacity);
        return pricePerNight * nights;
    };
    
    const totalPrice = calculateTotalPrice();

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onBookingConfirmed({
            roomId: room.id,
            guestName: guestName,
            price: totalPrice,
            contactNumber: contactNumber,
            email: `${guestName.toLowerCase().replace(/\s/g, '.')}@example.com`, // Using mock email for now
            checkIn: checkInDate,
            checkOut: checkOutDate,
        });
        setStep(2);
    };

    const AnimatedCheckIcon: React.FC = () => (
        <div className="w-24 h-24 mb-4">
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130.2 130.2">
                <style>{`
                    .circle-path {
                        stroke-dasharray: 390;
                        stroke-dashoffset: 390;
                        animation: draw-circle 0.6s ease-out forwards;
                    }
                    .check-path {
                        stroke-dasharray: 130;
                        stroke-dashoffset: 130;
                        animation: draw-check 0.4s ease-out 0.5s forwards;
                    }
                    @keyframes draw-circle {
                        to { stroke-dashoffset: 0; }
                    }
                    @keyframes draw-check {
                        to { stroke-dashoffset: 0; }
                    }
                `}</style>
                <circle className="circle-path" fill="none" stroke="#4CAF50" strokeWidth="6" strokeMiterlimit="10" cx="65.1" cy="65.1" r="62.1"/>
                <polyline className="check-path" fill="none" stroke="#4CAF50" strokeWidth="6" strokeLinecap="round" strokeMiterlimit="10" points="100.2,40.2 51.5,88.8 29.8,67.5 "/>
            </svg>
        </div>
    );

    const renderContent = () => {
        if (step === 2) {
            return (
                <div className="flex flex-col items-center justify-center text-center p-6 h-full">
                    <AnimatedCheckIcon />
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Request Sent!</h2>
                    <p className="text-gray-600">Your booking request for the <span className="font-semibold">{room.name}</span> has been received.</p>
                    <p className="text-gray-600 mt-2">You'll be notified once it's confirmed by the admin.</p>
                    <button onClick={onClose} className="mt-8 bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark w-full max-w-xs">
                        Done
                    </button>
                </div>
            );
        }

        return (
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 id="booking-sidebar-title" className="text-xl font-bold text-gray-800">Complete Your Booking</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800" aria-label="Close booking panel">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
                    <div className="p-6 space-y-6">
                        <div>
                            <h3 className="font-bold text-lg text-primary">{room.name}</h3>
                            <p className="text-sm text-gray-500">Up to {room.capacity} guests</p>
                        </div>

                        <div className="p-4 border rounded-md bg-gray-50">
                            <h4 className="font-semibold text-gray-800 mb-3">Client Information</h4>
                             <div className="space-y-4">
                                <FormInput
                                    id="guestName"
                                    label="Full Name"
                                    type="text"
                                    value={guestName}
                                    onChange={(e) => setGuestName(e.target.value)}
                                    required
                                    icon={<UsersIcon className="w-5 h-5 text-gray-400" />}
                                />
                                <FormInput
                                    id="contactNumber"
                                    label="Contact Number"
                                    type="tel"
                                    value={contactNumber}
                                    onChange={(e) => setContactNumber(e.target.value)}
                                    required
                                    icon={<PhoneIcon className="w-5 h-5 text-gray-400" />}
                                />
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-gray-700">Cancellation Policy</h4>
                            <p className="mt-1 text-sm text-gray-500 bg-gray-50 p-3 rounded-md border">Free cancellation up to 24 hours after booking confirmation.</p>
                        </div>

                    </div>
                    <div className="p-6 border-t mt-auto sticky bottom-0 bg-white">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-medium">Total Price</span>
                            <span className="text-2xl font-bold">₱{totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                        <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors">
                            Request to Book
                        </button>
                    </div>
                </form>
            </div>
        )
    }

    return (
        <>
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
                onClick={onClose}
                aria-hidden="true"
            ></div>
            <div
                className="fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out"
                role="dialog"
                aria-modal="true"
                aria-labelledby="booking-sidebar-title"
            >
                {renderContent()}
            </div>
        </>
    );
};

export default BookingModal;
