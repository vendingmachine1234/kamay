import React, { useState } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';
// FIX: Updated import path for AdminView to use the central types.ts file.
import type { AdminView } from '../types';

interface AdminLayoutProps {
    children: React.ReactNode;
    onNavigate: (view: AdminView) => void;
    activeView: AdminView;
    onLogout: () => void;
    onSwitchToClient: () => void;
    totalBookings: number;
    totalUsers: number;
    hasUnreadMessages: boolean;
    logoUrl: string;
    onLogoChange: (url: string) => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, onNavigate, activeView, onLogout, onSwitchToClient, totalBookings, totalUsers, hasUnreadMessages, logoUrl, onLogoChange }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(prev => !prev);
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <AdminSidebar 
                onNavigate={onNavigate}
                activeView={activeView}
                onLogout={onLogout}
                onSwitchToClient={onSwitchToClient}
                totalBookings={totalBookings}
                totalUsers={totalUsers}
                isOpen={isSidebarOpen}
                onClose={toggleSidebar}
                hasUnreadMessages={hasUnreadMessages}
                logoUrl={logoUrl}
                onLogoChange={onLogoChange}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <AdminHeader onToggleSidebar={toggleSidebar} activeView={activeView} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                    <div className="container mx-auto px-4 sm:px-6 py-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
