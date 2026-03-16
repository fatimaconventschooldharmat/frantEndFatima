import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppContext } from '../../context/AppContext';

const StudentsList = () => {
    const { axios, isTeacher } = useAppContext();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const url = isTeacher ? '/api/student/teacher/students' : '/api/student/students';
            const { data } = await axios.get(url);
            if (data.success) {
                setStudents(data.students);
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            console.error(err);
            toast.error('Error fetching students');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleEdit = (id) => {
        const base = isTeacher ? '/teacher' : '/seller';
        navigate(`${base}/student/${id}/edit`);
    };

    return (
        <div className="no-scrollbar flex-1 h-[95vh] overflow-y-auto p-6">
            <h2 className="text-2xl font-bold mb-4">Students {isTeacher ? '(teacher)' : ''}</h2>
            {loading ? (
                <div className="text-center py-12">Loading...</div>
            ) : (
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scholar No</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {students.map((stu) => (
                            <tr key={stu._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{stu.scholarNumber}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{stu.studentName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{stu.classed}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                    <button
                                        onClick={() => handleEdit(stu._id)}
                                        className="text-blue-600 hover:text-blue-900"
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default StudentsList;
