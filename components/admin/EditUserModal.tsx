import React, { useState, useEffect } from 'react';
// Fix: Use more specific SignupActivity type and remove unused Activity type.
import type { SignupActivity } from '../../types';
import { XMarkIcon } from '../icons';

interface EditUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    // Fix: Use more specific SignupActivity type for onSave to match what is passed from AdminUsersPage.
    onSave: (updates: Partial<Omit<SignupActivity, 'id'>>) => void;
    user: SignupActivity;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ isOpen, onClose, onSave, user }) => {
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [joinDate, setJoinDate] = useState('');

    useEffect(() => {
        if (user) {
            setUserName(user.details.userName);
            setEmail(user.details.email);
            setJoinDate(user.timestamp.toISOString().split('T')[0]);
        }
    }, [user]);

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
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            details: {
                // NOTE: This will overwrite the avatar, as the modal doesn't manage it.
                // The update handler in App.tsx should merge details to prevent data loss.
                userName,
                email,
                // Fix: Add missing 'avatar' property to conform to the SignupDetails type.
                avatar: user.details.avatar,
            },
            timestamp: new Date(joinDate + 'T00:00:00'),
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl p-6 m-4 max-w-md w-full relative transform transition-all duration-300 ease-out animate-modal-pop-in">
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Edit User</h3>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:bg-gray-100">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="userName" className="block text-sm font-medium text-gray-700">User Name</label>
                        <input
                            type="text"
                            id="userName"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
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
                        <label htmlFor="joinDate" className="block text-sm font-medium text-gray-700">Join Date</label>
                        <input
                            type="date"
                            id="joinDate"
                            value={joinDate}
                            onChange={(e) => setJoinDate(e.target.value)}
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

export default EditUserModal;