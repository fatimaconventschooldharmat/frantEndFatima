import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Notify = () => {
    const { axios } = useAppContext();
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedNotification, setSelectedNotification] = useState(null);

    // Fetch notifications
    const fetchNotifications = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get('/api/notification/get');
            if (data.success) {
                setNotifications(data.notifications);
            } else {
                toast.error(data.message || "Failed to fetch notifications");
            }
        } catch (error) {
            console.error("Error fetching notifications:", error);
            toast.error("Error fetching notifications");
        } finally {
            setLoading(false);
        }
    }

    // Mark notification as read
    const handleMarkAsRead = async (notificationId) => {
        try {
            const { data } = await axios.put(`/api/notification/read/${notificationId}`);
            if (data.success) {
                fetchNotifications();
            }
        } catch (error) {
            console.error("Error marking notification as read:", error);
        }
    }

    // Delete notification
    const handleDeleteNotification = async (notificationId) => {
        try {
            const { data } = await axios.delete(`/api/notification/delete/${notificationId}`);
            if (data.success) {
                toast.success("Notification deleted");
                fetchNotifications();
                setSelectedNotification(null);
            }
        } catch (error) {
            console.error("Error deleting notification:", error);
            toast.error("Error deleting notification");
        }
    }

    useEffect(() => {
        fetchNotifications();
    }, []);

    // Get priority color
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high':
                return 'bg-red-50 border-red-300';
            case 'medium':
                return 'bg-yellow-50 border-yellow-300';
            case 'low':
                return 'bg-blue-50 border-blue-300';
            default:
                return 'bg-gray-50 border-gray-300';
        }
    }

    // Get type icon and color
    const getTypeInfo = (type) => {
        switch (type) {
            case 'announcement':
                return { icon: '📢', color: 'bg-blue-100 text-blue-700' };
            case 'alert':
                return { icon: '⚠️', color: 'bg-red-100 text-red-700' };
            case 'event':
                return { icon: '🎉', color: 'bg-purple-100 text-purple-700' };
            case 'holiday':
                return { icon: '🎊', color: 'bg-green-100 text-green-700' };
            case 'exam':
                return { icon: '📝', color: 'bg-orange-100 text-orange-700' };
            default:
                return { icon: '📌', color: 'bg-gray-100 text-gray-700' };
        }
    }

    // Format date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6">
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">📬 Notifications</h1>
                <p className="text-gray-600 mt-2">Stay updated with school announcements and important alerts</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Notifications List */}
                <div className="lg:col-span-2">
                    {notifications.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">📭</div>
                            <p className="text-xl text-gray-500">No notifications yet</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {notifications.map((notification) => {
                                const typeInfo = getTypeInfo(notification.type);
                                const isRead = notification.isRead && Object.values(notification.isRead).some(v => v);

                                return (
                                    <div
                                        key={notification._id}
                                        onClick={() => {
                                            setSelectedNotification(notification);
                                            handleMarkAsRead(notification._id);
                                        }}
                                        className={`p-4 rounded-lg border-l-4 cursor-pointer transition-all transform hover:scale-105 ${getPriorityColor(notification.priority)} ${selectedNotification?._id === notification._id ? 'ring-2 ring-blue-500' : ''
                                            }`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`text-2xl flex-shrink-0 ${typeInfo.color} px-2 py-1 rounded`}>
                                                {typeInfo.icon}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <h3 className="font-bold text-gray-800 text-lg break-words">
                                                        {notification.title}
                                                    </h3>
                                                    {!isRead && (
                                                        <span className="inline-block w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></span>
                                                    )}
                                                </div>
                                                <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                                                    {notification.message}
                                                </p>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <span className="text-xs text-gray-500">
                                                        {formatDate(notification.createdAt)}
                                                    </span>
                                                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${notification.priority === 'high' ? 'bg-red-200 text-red-700' :
                                                            notification.priority === 'medium' ? 'bg-yellow-200 text-yellow-700' :
                                                                'bg-blue-200 text-blue-700'
                                                        }`}>
                                                        {notification.priority?.toUpperCase()}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Notification Detail Panel */}
                <div className="lg:col-span-1">
                    {selectedNotification ? (
                        <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`text-3xl ${getTypeInfo(selectedNotification.type).color} px-3 py-1 rounded`}>
                                        {getTypeInfo(selectedNotification.type).icon}
                                    </span>
                                    <button
                                        onClick={() => setSelectedNotification(null)}
                                        className="text-gray-500 hover:text-gray-700 text-xl"
                                    >
                                        ✕
                                    </button>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                    {selectedNotification.title}
                                </h2>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase">Type</p>
                                    <p className="text-gray-700 capitalize mt-1">
                                        {selectedNotification.type}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase">Priority</p>
                                    <p className={`mt-1 inline-block px-3 py-1 rounded-full font-semibold text-sm ${selectedNotification.priority === 'high' ? 'bg-red-100 text-red-700' :
                                            selectedNotification.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-blue-100 text-blue-700'
                                        }`}>
                                        {selectedNotification.priority?.toUpperCase()}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase">Date</p>
                                    <p className="text-gray-700 mt-1">
                                        {new Date(selectedNotification.createdAt).toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-500 uppercase">Recipient Type</p>
                                    <p className="text-gray-700 capitalize mt-1">
                                        {selectedNotification.recipientType}
                                    </p>
                                </div>

                                <div className="border-t pt-4">
                                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Message</p>
                                    <p className="text-gray-700 leading-relaxed">
                                        {selectedNotification.message}
                                    </p>
                                </div>

                                {selectedNotification.attachmentUrl && (
                                    <div className="border-t pt-4">
                                        <a
                                            href={selectedNotification.attachmentUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block text-blue-600 hover:text-blue-800 font-semibold text-sm"
                                        >
                                            📎 View Attachment
                                        </a>
                                    </div>
                                )}

                                <div className="border-t pt-4 space-y-2">
                                    <button
                                        onClick={() => handleDeleteNotification(selectedNotification._id)}
                                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition-colors"
                                    >
                                        Delete Notification
                                    </button>
                                    <button
                                        onClick={() => setSelectedNotification(null)}
                                        className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 rounded-lg transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-lg shadow-lg p-6 text-center text-gray-500">
                            <p className="text-lg">👈 Select a notification to view details</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Notify
