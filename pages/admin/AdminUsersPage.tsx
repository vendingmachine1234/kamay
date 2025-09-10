
import React, { useMemo, useState } from 'react';
import type { Activity, SignupActivity } from '../../types';
import { UsersIcon, UserPlusIcon, PencilIcon, TrashIcon } from '../../components/icons';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import EditUserModal from '../../components/admin/EditUserModal';
import ImageWithLoader from '../../components/shared/ImageWithLoader';

interface AdminUsersPageProps {
    activities: Activity[];
    onDelete: (activityId: string) => void;
    onUpdate: (activityId: string, updates: Partial<Omit<Activity, 'id'>>) => void;
}

const AdminUsersPage: React.FC<AdminUsersPageProps> = ({ activities, onDelete, onUpdate }) => {
    const [userToDelete, setUserToDelete] = useState<SignupActivity | null>(null);
    const [userToEdit, setUserToEdit] = useState<SignupActivity | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const users = useMemo(() => 
        activities.filter((a): a is SignupActivity => a.type === 'signup')
    , [activities]);

    const filteredUsers = useMemo(() => 
        users.filter(user => 
            user.details.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.details.email.toLowerCase().includes(searchTerm.toLowerCase())
        )
    , [users, searchTerm]);

    const handleDeleteConfirm = () => {
        if (userToDelete) {
            onDelete(userToDelete.id);
            setUserToDelete(null);
        }
    };
    
    const handleUpdateConfirm = (updates: Partial<Omit<Activity, 'id'>>) => {
        if(userToEdit) {
            onUpdate(userToEdit.id, updates);
            setUserToEdit(null);
        }
    };
    
    const NoUsersFound: React.FC = () => (
        <div className="text-center p-8">
            <UsersIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-700">No Users Found</h2>
            <p className="text-gray-500 mt-2">No users match the current search criteria.</p>
        </div>
    );

    return (
        <div>
            <div className="mb-8 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Manage Users</h1>
                 <div className="text-right">
                    <p className="text-xl font-bold text-primary">{users.length}</p>
                    <p className="text-sm text-gray-500">Total Users</p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md">
                 <div className="p-4 bg-gray-50 border-b flex flex-col md:flex-row justify-between items-center gap-4">
                    <input
                        type="text"
                        placeholder="Search by user name or email..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full md:w-1/2 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-primary text-white font-semibold py-2 px-4 rounded-md hover:bg-primary-dark transition-colors">
                        <UserPlusIcon className="w-5 h-5" />
                        <span>Add User</span>
                    </button>
                </div>

                {/* Mobile Card View */}
                <div className="md:hidden">
                    {filteredUsers.length > 0 ? (
                        <div className="space-y-4 p-4">
                            {filteredUsers.map(user => {
                                const { userName, email, avatar } = user.details;
                                const isAdmin = email === 'admin@example.com';
                                return (
                                     <div key={user.id} className="bg-white rounded-lg border p-4 space-y-3">
                                        <div className="flex items-center gap-4">
                                            <div className="flex-shrink-0 h-12 w-12 rounded-full overflow-hidden">
                                                <ImageWithLoader className="w-full h-full" src={avatar} />
                                            </div>
                                            <div className="flex-1 truncate">
                                                <p className="font-medium text-gray-900 truncate">{userName}</p>
                                                <p className="text-sm text-gray-600 truncate">{email}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex justify-between items-center text-sm pt-3">
                                            <div>
                                                <p className="text-xs text-gray-500">Joined</p>
                                                <p className="font-medium text-gray-800">{user.timestamp.toLocaleDateString()}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 text-right">Role</p>
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${isAdmin ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                                    {isAdmin ? 'Admin' : 'User'}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="border-t pt-3 flex justify-end items-center gap-2">
                                            <button onClick={() => setUserToEdit(user)} className="text-primary hover:text-primary-dark p-2 rounded-md hover:bg-primary/10 transition-colors" title="Edit user">
                                                <PencilIcon className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => setUserToDelete(user)} className="text-red-600 hover:text-red-800 p-2 rounded-md hover:bg-red-500/10 transition-colors" title="Delete user">
                                                <TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <NoUsersFound />
                    )}
                </div>


                {/* Desktop Table View */}
                 <div className="hidden md:block overflow-x-auto">
                    {filteredUsers.length > 0 ? (
                        <table className="min-w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredUsers.map((user) => {
                                     const { userName, email, avatar } = user.details;
                                     const isAdmin = email === 'admin@example.com';
                                    return (
                                        <tr key={user.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10 rounded-full overflow-hidden">
                                                        <ImageWithLoader className="w-full h-full" src={avatar} />
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">{userName}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{email}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.timestamp.toLocaleDateString()}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${isAdmin ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                                    {isAdmin ? 'Admin' : 'User'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => setUserToEdit(user)} className="text-primary hover:text-primary-dark p-1 rounded-md hover:bg-primary/10 transition-colors" title="Edit user">
                                                        <PencilIcon className="w-5 h-5" />
                                                    </button>
                                                    <button onClick={() => setUserToDelete(user)} className="text-red-600 hover:text-red-800 p-1 rounded-md hover:bg-red-500/10 transition-colors" title="Delete user">
                                                        <TrashIcon className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    ) : (
                       <NoUsersFound />
                    )}
                 </div>
            </div>
            
            {userToDelete && (
                <ConfirmationModal
                    isOpen={!!userToDelete}
                    onClose={() => setUserToDelete(null)}
                    onConfirm={handleDeleteConfirm}
                    title="Delete User"
                    message={`Are you sure you want to delete the user "${userToDelete.details.userName}"? This action is permanent.`}
                />
            )}
            
            {userToEdit && (
                <EditUserModal
                    isOpen={!!userToEdit}
                    onClose={() => setUserToEdit(null)}
                    onSave={handleUpdateConfirm}
                    user={userToEdit}
                />
            )}

        </div>
    );
};

export default AdminUsersPage;