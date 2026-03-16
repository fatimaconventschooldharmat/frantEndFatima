import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const AddNotification = () => {
    const { axios } = useAppContext();

    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [type, setType] = useState('announcement');
    const [recipientType, setRecipientType] = useState('all');
    const [priority, setPriority] = useState('medium');
    const [attachmentUrl, setAttachmentUrl] = useState('');
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const notificationData = {
                title,
                message,
                type,
                recipientType,
                priority,
                attachmentUrl: attachmentUrl || undefined,
            };
            const { data } = await axios.post('/api/notification/create', notificationData);
            if (data.success) {
                toast.success('Notification created successfully');
                setTitle('');
                setMessage('');
                setType('announcement');
                setRecipientType('all');
                setPriority('medium');
                setAttachmentUrl('');
            } else {
                toast.error(data.message || 'Failed to create notification');
            }
        } catch (err) {
            console.error(err);
            toast.error(err.message || 'Error creating notification');
        }
    };

    return (
        <div className="no-scrollbar flex-1 h-[95vh] overflow-y-auto py-6 px-4 md:px-10">
            <h2 className="text-2xl font-bold mb-6">Create Notification</h2>
            <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
                <div className="flex flex-col gap-1">
                    <label htmlFor="title" className="font-medium">Title</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="outline-none py-2 px-3 rounded border border-gray-400"
                        required
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="message" className="font-medium">Message</label>
                    <textarea
                        id="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={4}
                        className="outline-none py-2 px-3 rounded border border-gray-400"
                        required
                    ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="type" className="font-medium">Type</label>
                        <select
                            id="type"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            className="outline-none py-2 px-3 rounded border border-gray-400"
                        >
                            <option value="announcement">Announcement</option>
                            <option value="alert">Alert</option>
                            <option value="event">Event</option>
                            <option value="holiday">Holiday</option>
                            <option value="exam">Exam</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="recipientType" className="font-medium">Recipient</label>
                        <select
                            id="recipientType"
                            value={recipientType}
                            onChange={(e) => setRecipientType(e.target.value)}
                            className="outline-none py-2 px-3 rounded border border-gray-400"
                        >
                            <option value="all">All</option>
                            <option value="students">Students</option>
                            <option value="teachers">Teachers</option>
                            <option value="parents">Parents</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="priority" className="font-medium">Priority</label>
                        <select
                            id="priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="outline-none py-2 px-3 rounded border border-gray-400"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="attachmentUrl" className="font-medium">Attachment URL (optional)</label>
                        <input
                            id="attachmentUrl"
                            type="url"
                            value={attachmentUrl}
                            onChange={(e) => setAttachmentUrl(e.target.value)}
                            className="outline-none py-2 px-3 rounded border border-gray-400"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="fileUpload" className="font-medium">Upload Attachment (image/file)</label>
                    <input
                        id="fileUpload"
                        type="file"
                        onChange={async (e) => {
                            const chosen = e.target.files[0];
                            if (chosen) {
                                setFile(chosen);
                                setUploading(true);
                                const form = new FormData();
                                form.append('file', chosen);
                                try {
                                    const { data } = await axios.post('/api/notification/upload', form, {
                                        headers: { 'Content-Type': 'multipart/form-data' },
                                    });
                                    if (data.success) {
                                        setAttachmentUrl(data.url);
                                        toast.success('File uploaded');
                                    } else {
                                        toast.error(data.message || 'Upload failed');
                                    }
                                } catch (err) {
                                    console.error(err);
                                    toast.error('Upload error');
                                } finally {
                                    setUploading(false);
                                }
                            }
                        }}
                        className="outline-none"
                    />
                    {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
                    {attachmentUrl && !file && (
                        <p className="text-sm text-gray-500 break-all">Current URL: {attachmentUrl}</p>
                    )}
                </div>

                <button className="px-8 py-2.5 bg-primary text-white font-medium rounded">
                    Create
                </button>
            </form>
        </div>
    );
};

export default AddNotification;
