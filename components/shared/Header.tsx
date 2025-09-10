import React, { useState, useRef, useEffect } from 'react';
import { UserCircleIcon, ChevronDownIcon, LogoutIcon, Bars3Icon, XMarkIcon, BriefcaseIcon, PencilIcon } from '../icons';
import type { UserRole, RoomInfo, ClientView } from '../../types';
import ImageWithLoader from './ImageWithLoader';

interface HeaderProps {
    onNavigate: (view: ClientView) => void;
    userRole: UserRole | null;
    userName: string | null;
    onLogout: () => void;
    onSwitchToAdmin: () => void;
    onBookNowClick: () => void;
    onOpenAuthModal: () => void;
    onSelectRoom: (room: RoomInfo) => void;
    hasConfirmedBookings: boolean;
    logoUrl: string;
    onLogoChange: (url: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, userRole, userName, onLogout, onSwitchToAdmin, onBookNowClick, onOpenAuthModal, onSelectRoom, hasConfirmedBookings, logoUrl, onLogoChange }) => {
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isExploreDropdownOpen, setIsExploreDropdownOpen] = useState(false);
    const userDropdownRef = useRef<HTMLDivElement>(null);
    const exploreDropdownRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (exploreDropdownRef.current && !exploreDropdownRef.current.contains(event.target as Node)) {
                setIsExploreDropdownOpen(false);
            }
            if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
                setIsUserDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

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


    const navLinks: { name: string; view: ClientView }[] = [
        { name: 'Our Rooms', view: 'rooms' },
        { name: 'Our Services', view: 'services' },
        { name: 'About Us', view: 'about' },
    ];
    
    const handleLogout = () => {
        onLogout();
        setIsUserDropdownOpen(false);
        setIsMobileMenuOpen(false);
    };

    const handleMobileNav = (view: ClientView) => {
        onNavigate(view);
        setIsMobileMenuOpen(false);
    };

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
            <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-30">
                <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                    {/* Logo */}
                    <div 
                        className="flex items-center gap-2 cursor-pointer group relative"
                        onClick={handleLogoClick}
                        aria-label="Change logo"
                        title="Click to change logo"
                    >
                        <ImageWithLoader src={logoUrl} className="w-9 h-9 object-cover rounded-full" />
                         <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-full flex items-center justify-center transition-opacity">
                            <PencilIcon className="h-4 w-4 text-white opacity-0 group-hover:opacity-100" />
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-6">
                             <nav className="relative" ref={exploreDropdownRef}>
                                <button
                                    onClick={() => setIsExploreDropdownOpen(p => !p)}
                                    className="flex items-center gap-1 text-gray-600 hover:text-primary font-medium transition-colors"
                                >
                                    <span>Explore</span>
                                    <ChevronDownIcon className={`w-4 h-4 transition-transform ${isExploreDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isExploreDropdownOpen && (
                                    <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-40 ring-1 ring-black ring-opacity-5">
                                        {navLinks.map(link => (
                                            <a
                                                key={link.view}
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    onNavigate(link.view);
                                                    setIsExploreDropdownOpen(false);
                                                }}
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                            >
                                                {link.name}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </nav>
                        </div>

                        {/* Book Now Button (Always Visible) */}
                         <button onClick={onBookNowClick} className="bg-primary text-white font-semibold py-2 px-5 rounded-md hover:bg-primary-dark transition-colors">Book Now</button>

                        {/* Desktop Auth */}
                        <div className="hidden md:flex items-center">
                            {userRole ? (
                                <div className="flex items-center gap-4">
                                     {userRole === 'admin' && (
                                         <button onClick={onSwitchToAdmin} className="text-gray-600 hover:text-primary font-medium transition-colors">Admin Panel</button>
                                     )}
                                     <div className="relative" ref={userDropdownRef}>
                                         <button onClick={() => setIsUserDropdownOpen(p => !p)} className="flex items-center" aria-label="User menu">
                                             <UserCircleIcon className="w-8 h-8 text-gray-600" />
                                         </button>
                                        {isUserDropdownOpen && (
                                            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg z-40 ring-1 ring-black ring-opacity-5 font-normal text-sm">
                                                <div className="px-4 py-3 border-b">
                                                    <p className="font-semibold text-gray-800 truncate">{userName}</p>
                                                    <p className="text-xs text-gray-500">Welcome back</p>
                                                </div>
                                                <div className="py-1">
                                                    <button
                                                        onClick={() => {
                                                            onNavigate('my-bookings');
                                                            setIsUserDropdownOpen(false);
                                                        }}
                                                        className="w-full text-left flex items-center justify-between px-4 py-2.5 text-gray-700 hover:bg-gray-100"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <BriefcaseIcon className="w-5 h-5 text-gray-500" />
                                                            <span>My Bookings</span>
                                                        </div>
                                                        {hasConfirmedBookings && (
                                                            <span className="w-2 h-2 bg-green-500 rounded-full" aria-label="New booking confirmation"></span>
                                                        )}
                                                    </button>
                                                </div>
                                                <div className="border-t py-1">
                                                    <button onClick={handleLogout} className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-100">
                                                        <LogoutIcon className="w-5 h-5 text-gray-500" />
                                                        <span>Sign Out</span>
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                     </div>
                                </div>
                             ) : (
                                <button onClick={onOpenAuthModal} className="text-gray-600 hover:text-primary font-medium transition-colors">Sign In</button>
                            )}
                        </div>

                        {/* Mobile Menu Trigger */}
                        <div className="md:hidden">
                            <button onClick={() => setIsMobileMenuOpen(true)} className="p-1 text-gray-600 hover:text-primary" aria-label="Open menu">
                                <Bars3Icon className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Panel */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-white z-50 flex flex-col md:hidden" role="dialog" aria-modal="true">
                    {/* Menu Header */}
                    <div className="flex justify-between items-center px-6 py-3 border-b">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={handleLogoClick} title="Click to change logo">
                           <ImageWithLoader src={logoUrl} className="w-9 h-9 object-cover rounded-full" />
                        </div>
                        <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" className="p-2"><XMarkIcon className="w-6 h-6 text-gray-600" /></button>
                    </div>
                    {/* Menu Content */}
                    <div className="p-6 flex flex-col flex-grow">
                        <nav className="flex flex-col gap-5 mb-8">
                             {userRole && (
                                <a href="#" onClick={e => { e.preventDefault(); handleMobileNav('my-bookings'); }} className="text-lg text-gray-700 hover:text-primary font-medium flex items-center justify-between">
                                    <span>My Bookings</span>
                                    {hasConfirmedBookings && (
                                        <span className="w-2 h-2 bg-green-500 rounded-full" aria-label="New booking confirmation"></span>
                                    )}
                                </a>
                            )}
                            {navLinks.map(link => ( <a key={link.view} href="#" onClick={e => { e.preventDefault(); handleMobileNav(link.view); }} className="text-lg text-gray-700 hover:text-primary font-medium">{link.name}</a>))}
                        </nav>
                        <div className="mt-auto border-t pt-6 space-y-4">
                            {userRole ? (
                                <>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <UserCircleIcon className="w-8 h-8 text-gray-600" />
                                            <span className="font-semibold">{userName}</span>
                                        </div>
                                        <button onClick={handleLogout} className="text-gray-600 hover:text-primary p-2"><LogoutIcon className="w-6 h-6" /></button>
                                    </div>
                                    {userRole === 'admin' && (<button onClick={() => {onSwitchToAdmin(); setIsMobileMenuOpen(false);}} className="w-full text-center text-primary font-medium border border-primary py-2.5 rounded-md hover:bg-primary/5">Admin Panel</button>)}
                                </>
                            ) : (
                                <button onClick={() => { onOpenAuthModal(); setIsMobileMenuOpen(false); }} className="w-full bg-primary text-white font-semibold py-3 px-5 rounded-md hover:bg-primary-dark">Sign In</button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;