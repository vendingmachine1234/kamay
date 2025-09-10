
import React, { useState, useEffect } from 'react';
import type { BookingActivity, BookingDetails } from '../../types';
import { XMarkIcon } from '../icons';
import { ROOM_DETAILS, getSeasonalPrice } from '../../constants';

interface EditBookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    // Fix: Correctly type `onSave` to expect a partial `BookingActivity` since this modal only edits bookings.
    // This resolves the issue where the general `Activity` union type did not guarantee a `details` property.
    onSave: (updates: Partial<Omit<BookingActivity, 'id'>>) => void;
    booking: BookingActivity;
}

const EditBookingModal: React.FC<EditBookingModalProps> = ({ isOpen, onClose, onSave, booking }) => {
    const [guestName, setGuestName] = useState('');
    const [email, setEmail] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const [roomId, setRoomId] = useState('');
    const [price, setPrice] = useState(0);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [status, setStatus] = useState<BookingDetails['status']>('pending');


    useEffect(() => {
        if (booking) {
           const { details } = booking;
           setGuestName(details.guestName);
           setEmail(details.email);
           setContactNumber(details.contactNumber);
           setRoomId(details.roomId);
           setPrice(details.price);
           setCheckIn(details.checkIn);
           setCheckOut(details.checkOut);
           setStatus(details.status);
        }
    }, [booking]);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
        }
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    // Add useEffect to recalculate price when dates or room change
    useEffect(() => {
        if (!isOpen || !checkIn || !checkOut || !roomId) return;

        const room = ROOM_DETAILS.find(r => r.id === roomId);
        if (!room) return;
        
        const pricePerNight = getSeasonalPrice(checkIn, room.capacity);
        
        const oneDay = 24 * 60 * 60 * 1000;
        const startDate = new Date(checkIn);
        const endDate = new Date(checkOut);

        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || endDate <= startDate) {
            setPrice(pricePerNight); // Default to 1 night if dates are invalid
            return;
        }

        const diffDays = Math.round(Math.abs((startDate.getTime() - endDate.getTime()) / oneDay));
        const nights = diffDays > 0 ? diffDays : 1;
        setPrice(pricePerNight * nights);
        
    }, [checkIn, checkOut, roomId, isOpen]);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            details: {
                guestName,
                email,
                contactNumber,
                roomId,
                price: Number(price),
                checkIn,
                checkOut,
                status
            }
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 m-4 max-w-md w-full relative transform transition-all duration-300 ease-out animate-modal-pop-in">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Edit Booking</h3>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:bg-gray-100">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    <div>
                        <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">Guest Name</label>
                        <input
                            type="text"
                            id="guestName"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                     <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
                        <select
                            id="status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value as BookingDetails['status'])}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary bg-white"
                        >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="reserved">Reserved</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="roomId" className="block text-sm font-medium text-gray-700">Room</label>
                        <select
                            id="roomId"
                            value={roomId}
                            onChange={(e) => setRoomId(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary bg-white text-gray-900"
                            required
                        >
                            <option value="" disabled>Select a room</option>
                            {ROOM_DETAILS.map(room => (
                                <option key={room.id} value={room.id}>{room.shortName} - {room.name}</option>
                            ))}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="checkInDate" className="block text-sm font-medium text-gray-700">Check-in Date</label>
                        <input
                            type="date"
                            id="checkInDate"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="checkOutDate" className="block text-sm font-medium text-gray-700">Check-out Date</label>
                        <input
                            type="date"
                            id="checkOutDate"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Total Amount (₱)</label>
                        <input
                            type="number"
                            id="amount"
                            value={price}
                            onChange={(e) => setPrice(Number(e.target.value))}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary"
                            required
                        />
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-primary border border-transparent rounded-md text-sm font-medium text-white hover:bg-primary-dark"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
            <style>{`
                @keyframes modal-pop-in {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-modal-pop-in { animation: modal-pop-in 0.2s cubic-bezier(0.165, 0.84, 0.44, 1) forwards; }
            `}</style>
        </div>
    );
};

export default EditBookingModal;
