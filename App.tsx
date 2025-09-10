
import React, { useState, useEffect } from 'react';

import type {
    RoomInfo,
    SearchCriteria,
    BookingDetails,
    Activity,
    ClientView,
    AdminView,
    UserRole,
    BookingActivity,
    SignupActivity,
    SignupDetails,
    Destination,
} from './types';
import { ROOM_DETAILS, ROOM_OPTIONS } from './constants';

import ClientLayout from './layouts/ClientLayout';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/HomePage';
import HotelListPage from './pages/HotelListPage';
import HotelDetailPage from './pages/HotelDetailPage';
import ExplorePage from './pages/ExplorePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import RoomsPage from './pages/RoomsPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminChatPage from './pages/admin/AdminChatPage';

// AI Service
import { initializeFirebase, getLogoFromDB, saveLogoToDB, getDestinationsFromDB, saveDestinationsToDB, getHeroImageFromDB, saveHeroImageToDB } from './services/firebaseService';

const initialActivities: Activity[] = [
    {
      id: 'signup-admin',
      timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      type: 'signup',
      details: {
        userName: 'Admin User',
        email: 'admin@example.com',
        avatar: 'https://i.pravatar.cc/150?u=admin@example.com',
      },
      description: 'Admin User signed up.',
    },
    {
      id: 'booking-1',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      type: 'booking',
      details: {
        guestName: 'John Doe',
        email: 'john.doe@example.com',
        contactNumber: '09171234567',
        roomId: 'room-1',
        price: 35000,
        checkIn: '2024-08-10',
        checkOut: '2024-08-12',
        status: 'confirmed',
      },
      description: 'John Doe booked Ocean Vista Suite.',
    },
    {
      id: 'signup-1',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      type: 'signup',
      details: {
        userName: 'Jane Smith',
        email: 'jane.smith@example.com',
        avatar: 'https://i.pravatar.cc/150?u=jane.smith@example.com',
      },
      description: 'Jane Smith signed up.',
    },
    {
      id: 'booking-2',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      type: 'booking',
      details: {
        guestName: 'Peter Jones',
        email: 'peter.jones@example.com',
        contactNumber: '09187654321',
        roomId: 'room-3',
        price: 18000,
        checkIn: '2024-08-15',
        checkOut: '2024-08-17',
        status: 'pending',
      },
      description: 'Peter Jones requested to book Cozy Garden Retreat.',
    },
];

const initialDestinations: Destination[] = [
    { name: 'Paris, France', image: '/image/dest-paris.jpg' },
    { name: 'Kyoto, Japan', image: '/image/dest-kyoto.jpg' },
    { name: 'Santorini, Greece', image: '/image/dest-santorini.jpg' },
    { name: 'Rome, Italy', image: '/image/dest-rome.jpg' },
    { name: 'Bora Bora', image: '/image/dest-borabora.jpg' },
];


const App: React.FC = () => {
    // View Management
    const [view, setView] = useState<{ type: 'client' | 'admin'; page: ClientView | AdminView }>({ type: 'client', page: 'home' });
    const [previousView, setPreviousView] = useState<ClientView | null>(null);
    
    // User & Auth State
    const [userRole, setUserRole] = useState<UserRole | null>(null);
    const [userName, setUserName] = useState<string | null>(null);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [logoUrl, setLogoUrl] = useState<string>('');
    const [heroImageUrl, setHeroImageUrl] = useState<string>('/image/hero-main.jpg');

    // Data State
    const [activities, setActivities] = useState<Activity[]>(initialActivities);
    const [rooms, setRooms] = useState<RoomInfo[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(null);
    const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
    const [hasConfirmedBookings, setHasConfirmedBookings] = useState(false);
    const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);

    // UI State
    const [isBookingSidebarOpen, setIsBookingSidebarOpen] = useState(false);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        initializeFirebase();
        
        const fetchFirebaseData = async () => {
            try {
                // Fetch logo
                const storedLogoUrl = await getLogoFromDB();
                if (storedLogoUrl) {
                    setLogoUrl(storedLogoUrl);
                }

                // Fetch destinations
                const storedDests = await getDestinationsFromDB();
                if (storedDests) {
                    setDestinations(storedDests);
                } else {
                    // This block runs only if the fetch is successful but finds no data.
                    // It seeds the database with initial destinations.
                    await saveDestinationsToDB(initialDestinations);
                }

                // Fetch hero image
                const storedHeroUrl = await getHeroImageFromDB();
                if (storedHeroUrl) {
                    setHeroImageUrl(storedHeroUrl);
                }
            } catch (error) {
                console.error("Could not fetch data from Firebase on startup:", error);
                // In case of an error (e.g., "Client is offline"), we do nothing.
                // The app will fall back to its initial state without overwriting the database.
            }
        };
        
        fetchFirebaseData();
    }, []);

    const userBookings = activities.filter(a => a.type === 'booking' && a.details.guestName === userName) as BookingActivity[];

    // Handlers
    const handleNavigate = (page: ClientView) => setView({ type: 'client', page });
    const handleAdminNavigate = (page: AdminView) => setView({ type: 'admin', page });

    const handleLogin = (email: string): Promise<void> => {
        return new Promise((resolve) => {
            // Simulate network delay for a better UX with the loading spinner
            setTimeout(() => {
                const cleanedEmail = email.toLowerCase().trim();
                const existingUser = activities.find(a => a.type === 'signup' && a.details.email.toLowerCase().trim() === cleanedEmail) as SignupActivity | undefined;

                const name = existingUser 
                    ? existingUser.details.userName 
                    : (cleanedEmail === 'admin@example.com' ? 'Admin User' : cleanedEmail.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()));

                const role: UserRole = cleanedEmail === 'admin@example.com' ? 'admin' : 'user';
                setUserRole(role);
                setUserName(name);

                if (role === 'admin') {
                    setView({ type: 'admin', page: 'dashboard' });
                }

                setIsAuthModalOpen(false);
                resolve();
            }, 1500);
        });
    };

    const handleLogout = () => {
        setUserRole(null);
        setUserName(null);
        setView({ type: 'client', page: 'home' });
    };

    const handleSignup = async (name: string, email: string): Promise<void> => {
        const cleanedEmail = email.toLowerCase().trim();

        const userExists = activities.some(a => a.type === 'signup' && a.details.email.toLowerCase().trim() === cleanedEmail);
        if (userExists) {
            await handleLogin(cleanedEmail);
            return;
        }

        const newSignup: SignupActivity = {
            id: `signup-${Date.now()}`,
            timestamp: new Date(),
            type: 'signup',
            details: {
                userName: name,
                email: cleanedEmail,
                avatar: `https://i.pravatar.cc/150?u=${cleanedEmail}`,
            },
            description: `${name} signed up.`,
        };
        setActivities(prev => [newSignup, ...prev]);
        await handleLogin(cleanedEmail);
    };

    const handleSearch = (criteria: SearchCriteria) => {
        setIsSearching(true);
        setSearchCriteria(criteria);
        handleNavigate('list');
        setIsBookingSidebarOpen(false);
        setRooms([]); // Clear previous results immediately to show loading spinner

        // Simulate network delay for a better UX with the loading spinner
        setTimeout(() => {
            const selectedRoomOption = ROOM_OPTIONS.find(option => option.name === criteria.roomSelection);
            
            if (selectedRoomOption) {
                const filtered = ROOM_DETAILS.filter(room => room.id === selectedRoomOption.id);
                setRooms(filtered);
            } else {
                setRooms([]);
            }
            setIsSearching(false);
        }, 1500);
    };

    const handleSelectRoom = (room: RoomInfo) => {
        setPreviousView(view.page as ClientView);
        setSelectedRoom(room);
        handleNavigate('details');
    };
    
    const handleBackFromDetails = () => {
        handleNavigate(previousView || 'home');
    };

    const handleBookingConfirmed = (details: Omit<BookingDetails, 'status'>) => {
        const newBooking: BookingActivity = {
            id: `booking-${Date.now()}`,
            type: 'booking',
            timestamp: new Date(),
            details: { ...details, status: 'pending' },
            description: `${details.guestName} requested to book ${ROOM_DETAILS.find(r => r.id === details.roomId)?.name}.`
        };
        setActivities(prev => [newBooking, ...prev]);
    };

    const handleCancelBooking = (bookingId: string, currentDetails: BookingDetails) => {
        const roomName = ROOM_DETAILS.find(r => r.id === currentDetails.roomId)?.name || 'a room';
        handleUpdateActivity(bookingId, {
            details: { ...currentDetails, status: 'cancelled' },
            description: `${currentDetails.guestName} cancelled the booking for ${roomName}.`,
            timestamp: new Date() // Update timestamp to show as recent activity
        });
    };

    const handleUpdateActivity = (id: string, updates: Partial<Omit<Activity, 'id'>>) => {
        setActivities(prev => prev.map(act => {
            if (act.id !== id) {
                return act;
            }
    
            if (act.type === 'booking') {
                const bookingUpdates = updates as Partial<BookingActivity>;
                const updatedDetails: BookingDetails = { ...act.details, ...bookingUpdates.details };
                return { ...act, ...bookingUpdates, details: updatedDetails };
            }
    
            if (act.type === 'signup') {
                const signupUpdates = updates as Partial<SignupActivity>;
                const updatedDetails: SignupDetails = { ...act.details, ...signupUpdates.details };
                return { ...act, ...signupUpdates, details: updatedDetails };
            }
    
            return act;
        }));
    };

    const handleDeleteActivity = (id: string) => {
        setActivities(prev => prev.filter(act => act.id !== id));
    };

    const handleLogoChange = async (newLogoUrl: string) => {
        setLogoUrl(newLogoUrl);
        await saveLogoToDB(newLogoUrl);
    };

    const handleDestinationImageChange = async (index: number, newImageUrl: string) => {
        const updatedDestinations = [...destinations];
        updatedDestinations[index] = { ...updatedDestinations[index], image: newImageUrl };
        setDestinations(updatedDestinations);
        await saveDestinationsToDB(updatedDestinations);
    };

    const handleHeroImageChange = async (newHeroUrl: string) => {
        setHeroImageUrl(newHeroUrl);
        await saveHeroImageToDB(newHeroUrl);
    };

    useEffect(() => {
        const hasConfirmed = userBookings.some(b => b.details.status === 'confirmed');
        setHasConfirmedBookings(hasConfirmed);
    }, [activities, userName]);

    const renderClientPage = () => {
        switch (view.page) {
            case 'home':
                return <HomePage 
                    onSearch={handleSearch} 
                    destinations={destinations} 
                    onDestinationImageChange={handleDestinationImageChange}
                    heroImageUrl={heroImageUrl}
                    onHeroImageChange={handleHeroImageChange}
                />;
            case 'list':
                if (!searchCriteria) {
                    handleNavigate('home');
                    return null;
                }
                return <HotelListPage rooms={rooms} criteria={searchCriteria} onSelectRoom={handleSelectRoom} onNavigateHome={() => handleNavigate('home')} isSearching={isSearching} />;
            case 'details':
                if (!selectedRoom) {
                    handleNavigate(previousView || 'list');
                    return null;
                }
                return <HotelDetailPage 
                    room={selectedRoom} 
                    onBack={handleBackFromDetails} 
                    onBookingConfirmed={handleBookingConfirmed} 
                    userName={userName}
                    onOpenAuthModal={() => setIsAuthModalOpen(true)}
                    searchCriteria={searchCriteria}
                    previousView={previousView}
                />;
            case 'explore':
                return <ExplorePage onNavigateHome={() => handleNavigate('home')} />;
            case 'services':
                return <ServicesPage onNavigateHome={() => handleNavigate('home')} />;
            case 'about':
                return <AboutPage onNavigateHome={() => handleNavigate('home')} />;
            case 'rooms':
                return <RoomsPage onSelectRoom={handleSelectRoom} />;
            case 'my-bookings':
                return <MyBookingsPage bookings={userBookings} userName={userName} onSelectRoom={handleSelectRoom} onCancelBooking={handleCancelBooking} />;
            default:
                return <HomePage 
                    onSearch={handleSearch} 
                    destinations={destinations} 
                    onDestinationImageChange={handleDestinationImageChange} 
                    heroImageUrl={heroImageUrl}
                    onHeroImageChange={handleHeroImageChange}
                />;
        }
    };

    const renderAdminPage = () => {
        const bookings = activities.filter((act): act is BookingActivity => act.type === 'booking');
        switch (view.page) {
            case 'dashboard':
                return <AdminDashboardPage activities={activities} />;
            case 'bookings':
                return <AdminBookingsPage bookings={bookings} onUpdateBooking={handleUpdateActivity} onDeleteBooking={handleDeleteActivity} />;
            case 'users':
                return <AdminUsersPage activities={activities} onUpdate={handleUpdateActivity} onDelete={handleDeleteActivity} />;
            case 'settings':
                return <AdminSettingsPage />;
            case 'chat':
                return <AdminChatPage />;
            default:
                return <AdminDashboardPage activities={activities} />;
        }
    };

    if (view.type === 'admin') {
        const totalBookings = activities.filter(a => a.type === 'booking').length;
        const totalUsers = activities.filter(a => a.type === 'signup').length;
        return (
            <>
                <AdminLayout
                    activeView={view.page as AdminView}
                    onNavigate={handleAdminNavigate}
                    onLogout={handleLogout}
                    onSwitchToClient={() => setView({ type: 'client', page: 'home' })}
                    totalBookings={totalBookings}
                    totalUsers={totalUsers}
                    hasUnreadMessages={false}
                    logoUrl={logoUrl}
                    onLogoChange={handleLogoChange}
                >
                    {renderAdminPage()}
                </AdminLayout>
            </>
        );
    }
    
    return (
        <>
            <ClientLayout
                onNavigate={handleNavigate}
                userRole={userRole}
                userName={userName}
                onLogin={handleLogin}
                onSignup={handleSignup}
                onLogout={handleLogout}
                onSwitchToAdmin={() => setView({ type: 'admin', page: 'dashboard' })}
                isBookingSidebarOpen={isBookingSidebarOpen}
                onToggleBookingSidebar={() => setIsBookingSidebarOpen(p => !p)}
                onHeaderBookNowClick={() => setIsBookingSidebarOpen(true)}
                onSearch={handleSearch}
                isAuthModalOpen={isAuthModalOpen}
                onOpenAuthModal={() => setIsAuthModalOpen(true)}
                onCloseAuthModal={() => setIsAuthModalOpen(false)}
                onSelectRoom={handleSelectRoom}
                hasConfirmedBookings={hasConfirmedBookings}
                logoUrl={logoUrl}
                onLogoChange={handleLogoChange}
            >
                {renderClientPage()}
            </ClientLayout>
        </>
    );
};

export default App;
