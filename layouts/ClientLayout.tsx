
import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import BookingSidebar from '../components/booking/BookingSidebar';
import AuthModal from '../components/auth/AuthModal';
import type { UserRole, SearchCriteria, RoomInfo, ClientView } from '../types';

interface ClientLayoutProps {
    children: React.ReactNode;
    onNavigate: (view: ClientView) => void;
    userRole: UserRole | null;
    userName: string | null;
    onLogin: (email: string) => Promise<void>;
    onSignup: (name: string, email: string) => Promise<void>;
    onLogout: () => void;
    onSwitchToAdmin: () => void;
    isBookingSidebarOpen: boolean;
    onToggleBookingSidebar: () => void;
    onHeaderBookNowClick: () => void;
    onSearch: (criteria: SearchCriteria) => void;
    isAuthModalOpen: boolean;
    onOpenAuthModal: () => void;
    onCloseAuthModal: () => void;
    onSelectRoom: (room: RoomInfo) => void;
    hasConfirmedBookings: boolean;
    logoUrl: string;
    onLogoChange: (url: string) => void;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({
    children,
    onNavigate,
    userRole,
    userName,
    onLogin,
    onSignup,
    onLogout,
    onSwitchToAdmin,
    isBookingSidebarOpen,
    onToggleBookingSidebar,
    onHeaderBookNowClick,
    onSearch,
    isAuthModalOpen,
    onOpenAuthModal,
    onCloseAuthModal,
    onSelectRoom,
    hasConfirmedBookings,
    logoUrl,
    onLogoChange
}) => {
    return (
        <div className="flex flex-col min-h-screen font-sans bg-gray-50">
            <Header
                onNavigate={onNavigate}
                userRole={userRole}
                userName={userName}
                onLogout={onLogout}
                onSwitchToAdmin={onSwitchToAdmin}
                onBookNowClick={onHeaderBookNowClick}
                onOpenAuthModal={onOpenAuthModal}
                onSelectRoom={onSelectRoom}
                hasConfirmedBookings={hasConfirmedBookings}
                logoUrl={logoUrl}
                onLogoChange={onLogoChange}
            />
            <main className="flex-grow">
                {children}
            </main>
            <Footer logoUrl={logoUrl} />
            <BookingSidebar 
                isOpen={isBookingSidebarOpen}
                onClose={onToggleBookingSidebar}
                onSearch={onSearch}
            />
            {isAuthModalOpen && <AuthModal onClose={onCloseAuthModal} onLogin={onLogin} onSignup={onSignup} />}
        </div>
    );
};

export default ClientLayout;
