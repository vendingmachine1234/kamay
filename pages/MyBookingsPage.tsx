
import React, { useState } from 'react';
import type { BookingActivity, RoomInfo, BookingDetails } from '../types';
import { ROOM_DETAILS } from '../constants';
import { BriefcaseIcon, CalendarIcon, CheckCircleIcon, XCircleIcon, ClockIcon, TrashIcon, UserCircleIcon } from '../components/icons';
import ConfirmationModal from '../components/admin/ConfirmationModal';
import ImageWithLoader from '../components/shared/ImageWithLoader';

interface MyBookingsPageProps {
    userName: string | null;
    bookings: BookingActivity[];
    onCancelBooking: (bookingId: string, currentDetails: BookingDetails) => void;
    onSelectRoom: (room: RoomInfo) => void;
}

const StatusBadge: React.FC<{ status: BookingDetails['status'] }> = ({ status }) => {
    const statusMap = {
        pending: { text: 'Pending', icon: <ClockIcon className="w-4 h-4" />, classes: 'bg-yellow-100 text-yellow-800' },
        confirmed: { text: 'Confirmed', icon: <CheckCircleIcon className="w-4 h-4" />, classes: 'bg-green-100 text-green-800' },
        reserved: { text: 'Pending', icon: <ClockIcon className="w-4 h-4" />, classes: 'bg-yellow-100 text-yellow-800' },
        cancelled: { text: 'Cancelled', icon: <XCircleIcon className="w-4 h-4" />, classes: 'bg-gray-100 text-gray-800' },
    };
    const currentStatus = statusMap[status] || statusMap.cancelled;
    return (
        <div className={`inline-flex items-center gap-2 py-1 px-3 rounded-full text-xs font-semibold ${currentStatus.classes}`}>
            {currentStatus.icon}
            <span>{currentStatus.text}</span>
        </div>
    );
};

const BookingCard: React.FC<{ booking: BookingActivity; onCancel: () => void; onSelectRoom: (room: RoomInfo) => void; }> = ({ booking, onCancel, onSelectRoom }) => {
    const room = ROOM_DETAILS.find(r => r.id === booking.details.roomId);
    if (!room) return null;

    const canCancel = booking.details.status === 'pending' || booking.details.status === 'reserved';

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-1/3 h-48 md:h-auto">
                <ImageWithLoader src={room.imageUrls[0]} className="w-full h-full" />
            </div>
            <div className="p-6 flex flex-col flex-grow w-full">
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-2xl font-bold text-gray-800 hover:text-primary cursor-pointer" onClick={() => onSelectRoom(room)}>{room.name}</h2>
                    <StatusBadge status={booking.details.status} />
                </div>
                <div className="flex flex-col sm:flex-row gap-x-6 gap-y-2 text-gray-600 text-sm mb-4">
                    <div className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-gray-500" />
                        <span>Booked on: {booking.timestamp.toLocaleDateString()}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-gray-500" />
                        <span>Stay: {booking.details.checkIn} to {booking.details.checkOut}</span>
                    </div>
                </div>
                <div className="border-t pt-4 mt-auto flex justify-between items-center">
                    <p className="text-xl font-bold text-gray-800">₱{booking.details.price.toFixed(2)}</p>
                    {canCancel && (
                        <button
                            onClick={onCancel}
                            className="flex items-center gap-2 bg-red-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-red-600 transition-colors text-sm"
                        >
                            <TrashIcon className="w-4 h-4" />
                            <span>Cancel Booking</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const UserSidebar: React.FC<{ userName: string | null }> = ({ userName }) => {
    const navItems = [
        { name: 'My Bookings', icon: <BriefcaseIcon className="w-5 h-5" />, active: true },
    ];

    return (
        <aside className="w-full md:w-1/4 lg:w-1/5 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <div className="flex items-center gap-4 border-b pb-4 mb-4">
                    <UserCircleIcon className="w-12 h-12 text-gray-400" />
                    <div>
                        <p className="font-bold text-lg text-gray-800">{userName || 'Guest'}</p>
                        <p className="text-sm text-gray-500">Welcome Back</p>
                    </div>
                </div>
                <nav>
                    <ul className="space-y-1">
                        {navItems.map(item => (
                            <li key={item.name}>
                                <a
                                    href="#"
                                    onClick={e => e.preventDefault()}
                                    className={`flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                                        item.active
                                            ? 'bg-primary/10 text-primary'
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    {item.icon}
                                    <span>{item.name}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </aside>
    );
};

const MyBookingsPage: React.FC<MyBookingsPageProps> = ({ userName, bookings, onCancelBooking, onSelectRoom }) => {
    const [bookingToCancel, setBookingToCancel] = useState<BookingActivity | null>(null);

    const handleConfirmCancel = () => {
        if (bookingToCancel) {
            onCancelBooking(bookingToCancel.id, bookingToCancel.details);
            setBookingToCancel(null);
        }
    };

    return (
        <>
            <div className="bg-gray-50 min-h-screen">
                <div className="container mx-auto px-4 py-12">
                     <div className="flex flex-col md:flex-row gap-8 items-start">
                        <UserSidebar userName={userName} />

                        <main className="w-full md:w-3/4 lg:w-4/5">
                            <h1 className="text-4xl font-bold text-gray-800 mb-8">My Bookings</h1>
                            {bookings.length > 0 ? (
                                <div className="space-y-6">
                                    {bookings.map(booking => (
                                        <BookingCard
                                            key={booking.id}
                                            booking={booking}
                                            onCancel={() => setBookingToCancel(booking)}
                                            onSelectRoom={onSelectRoom}
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-16 bg-white rounded-lg shadow-md">
                                     <BriefcaseIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                    <h2 className="text-2xl font-semibold text-gray-700">You have no bookings</h2>
                                    <p className="text-gray-500 mt-2">Your next adventure awaits! Book a room to see your reservation here.</p>
                                </div>
                            )}
                        </main>
                    </div>
                </div>
            </div>
            {bookingToCancel && (
                 <ConfirmationModal
                    isOpen={!!bookingToCancel}
                    onClose={() => setBookingToCancel(null)}
                    onConfirm={handleConfirmCancel}
                    title="Cancel Booking"
                    message={`Are you sure you want to cancel your booking for the ${ROOM_DETAILS.find(r => r.id === bookingToCancel.details.roomId)?.name}? This action cannot be undone.`}
                />
            )}
        </>
    );
};

export default MyBookingsPage;
