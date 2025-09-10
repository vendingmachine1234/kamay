import React from 'react';
import { ChatBubbleLeftEllipsisIcon } from '../../components/icons';

const AdminChatPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Customer Chat</h1>
            
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                 <div className="flex justify-center mb-4">
                    <ChatBubbleLeftEllipsisIcon className="w-16 h-16 text-gray-300" />
                 </div>
                <h2 className="text-xl font-semibold text-gray-700">Live Customer Chat Coming Soon</h2>
                <p className="text-gray-500 mt-2">This section will provide a real-time chat interface to assist customers.</p>
            </div>
        </div>
    );
};

export default AdminChatPage;
