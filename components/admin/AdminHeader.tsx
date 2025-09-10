import React from 'react';
import { Bars3Icon } from '../icons';
import type { AdminView } from '../../types';

interface AdminHeaderProps {
    onToggleSidebar: () => void;
    activeView: AdminView;
}

const viewTitles: Record<AdminView, string> = {
    dashboard: 'Dashboard',
    bookings: 'Bookings',
    users: 'Users',
    settings: 'Settings',
    chat: 'Customer Chat',
};

const AdminHeader: React.FC<AdminHeaderProps> = ({ onToggleSidebar, activeView }) => {
    return (
        <header className="md:hidden bg-white shadow-md p-4 flex items-center">
            <button 
                onClick={onToggleSidebar}
                className="text-gray-600 hover:text-gray-800"
                aria-label="Open sidebar"
            >
                <Bars3Icon className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-800 ml-4 capitalize">
                {viewTitles[activeView]}
            </h1>
        </header>
    );
};

export default AdminHeader;
