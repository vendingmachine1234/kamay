import React, { useRef } from 'react';
// FIX: Updated import path for AdminView to use the central types.ts file.
import type { AdminView } from '../../types';
import { ChartBarIcon, BriefcaseIcon, UsersIcon, Cog6ToothIcon, LogoutIcon, XMarkIcon, ChatBubbleLeftEllipsisIcon, PencilIcon } from '../icons';
import ImageWithLoader from '../shared/ImageWithLoader';

interface AdminSidebarProps {
    onNavigate: (view: AdminView) => void;
    activeView: AdminView;
    onLogout: () => void;
    onSwitchToClient: () => void;
    totalBookings: number;
    totalUsers: number;
    isOpen: boolean;
    onClose: () => void;
    hasUnreadMessages: boolean;
    logoUrl: string;
    onLogoChange: (url: string) => void;
}

interface NavLinkProps {
    icon: React.ReactNode;
    label: string;
    view: AdminView;
    activeView: AdminView;
    onClick: (view: AdminView) => void;
    count?: number;
    hasNotification?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, view, activeView, onClick, count, hasNotification }) => (
    <button
        onClick={() => onClick(view)}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors duration-200 ${
            activeView === view
                ? 'bg-primary text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
        }`}
    >
        <div className="flex items-center space-x-3">
            {icon}
            <span className="font-medium">{label}</span>
        </div>
        
        {hasNotification && (
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full" aria-label="New messages"></span>
        )}
        
        {count !== undefined && count > 0 && (
            <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                activeView === view ? 'bg-white text-primary' : 'bg-gray-600 text-white'
            }`}>
                {count}
            </span>
        )}
    </button>
);

const AdminSidebar: React.FC<AdminSidebarProps> = ({ onNavigate, activeView, onLogout, onSwitchToClient, totalBookings, totalUsers, isOpen, onClose, hasUnreadMessages, logoUrl, onLogoChange }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleLogoClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                onLogoChange(base64String);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const navItems = [
        { icon: <ChartBarIcon className="w-6 h-6" />, label: "Dashboard", view: 'dashboard' as AdminView },
        { icon: <BriefcaseIcon className="w-6 h-6" />, label: "Bookings", view: 'bookings' as AdminView, count: totalBookings },
        { icon: <UsersIcon className="w-6 h-6" />, label: "Users", view: 'users' as AdminView, count: totalUsers },
        { icon: <ChatBubbleLeftEllipsisIcon className="w-6 h-6" />, label: "Chat", view: 'chat' as AdminView, hasNotification: hasUnreadMessages },
        { icon: <Cog6ToothIcon className="w-6 h-6" />, label: "Settings", view: 'settings' as AdminView },
    ];
    
    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/gif, image/webp"
                style={{ display: 'none' }}
                aria-hidden="true"
            />
            {/* Backdrop for mobile */}
            <div 
                className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>
            
            <div className={`fixed inset-y-0 left-0 w-64 bg-gray-800 text-white flex flex-col h-screen p-4 z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-3">
                        <div 
                            onClick={handleLogoClick}
                            className="flex-shrink-0 cursor-pointer group relative"
                            title="Click to change logo"
                        >
                            <ImageWithLoader src={logoUrl} className="w-8 h-8 object-cover rounded-full" />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-full flex items-center justify-center transition-opacity">
                                <PencilIcon className="h-4 w-4 text-white opacity-0 group-hover:opacity-100" />
                            </div>
                        </div>
                        <button
                            onClick={onSwitchToClient}
                            className="text-sm text-gray-300 hover:text-white hover:underline"
                        >
                            View Site
                        </button>
                    </div>
                    <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white" aria-label="Close sidebar">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map(item => (
                        <NavLink
                            key={item.view}
                            icon={item.icon}
                            label={item.label}
                            view={item.view}
                            activeView={activeView}
                            onClick={(view) => {
                                onNavigate(view);
                                onClose();
                            }}
                            count={item.count}
                            hasNotification={item.hasNotification}
                        />
                    ))}
                </nav>

                <div className="mt-auto">
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-700 hover:text-white transition-colors duration-200"
                    >
                        <LogoutIcon className="w-6 h-6" />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </div>
        </>
    );
};

export default AdminSidebar;