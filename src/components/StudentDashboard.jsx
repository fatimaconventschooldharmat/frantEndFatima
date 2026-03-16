import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import axios from 'axios';

const StudentDashboard = () => {
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('studentToken');
            if (!token) {
                toast.error('Not logged in');
                setLoading(false);
                return;
            }
            try {
                const { data } = await axios.get('/api/student/me', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (data.success) {
                    setStudent(data.student);
                } else {
                    toast.error(data.message || 'Failed to load data');
                    localStorage.removeItem('studentToken');
                    setTimeout(() => {
                        window.location.href = '/student/login';
                    }, 1500);
                }
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401) {
                    toast.error('Session expired. Please login again.');
                    localStorage.removeItem('studentToken');
                    window.location.href = '/student/login';
                } else {
                    toast.error('Error loading data');
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);
    if (loading) {
        return <div className="flex justify-center items-center h-screen text-xl">Loading...</div>;
    }

    if (!student) {
        return <div className="flex justify-center items-center h-screen text-xl text-red-600">No student data available</div>;
    }

    return (
        <div className="mt-12 px-4 md:px-8">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-primary">{student.studentName.toUpperCase()} DASHBOARD</h1>
                    <button
                        onClick={() => {
                            localStorage.removeItem('studentToken');
                            window.location.href = '/student/login';
                        }}
                        className="text-sm text-red-600 hover:underline"
                    >Logout</button>
                </div>

                {/* personal info same as StudentDetails */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-600 mb-2">Scholar Number</label>
                            <p className="text-lg text-primary font-semibold">{student.scholarNumber}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-600 mb-2">Student Name</label>
                            <p className="text-lg text-primary font-semibold">{student.studentName}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-600 mb-2">Date of Birth</label>
                            <p className="text-lg text-primary font-semibold">{student.dob}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-600 mb-2">Class</label>
                            <p className="text-lg text-primary font-semibold">{student.classed}</p>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-600 mb-2">Father Name</label>
                            <p className="text-lg text-primary font-semibold">{student.fatherName}</p>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-600 mb-2">Mother Name</label>
                            <p className="text-lg text-primary font-semibold">{student.motherName}</p>
                        </div>
                    </div>
                </div>

                {/* performance */}
                {student.performance && student.performance.length > 0 && (
                    <div className="mt-8">
                        <h2 className="text-2xl font-semibold mb-4">Performance</h2>
                        <div className="space-y-2">
                            {student.performance.map((sub, idx) => (
                                <p key={idx} className="p-2 border rounded">
                                    {sub.subject}: {sub.totalMarks}
                                </p>
                            ))}
                        </div>
                    </div>
                )}

                {/* attendance */}
                {student.attendance && (
                    <div className="mt-8">
                        <h2 className="text-2xl font-semibold mb-4">Attendance</h2>
                        {/* monthly breakdown if exists */}
                        {student.attendance.monthly && student.attendance.monthly.length > 0 ? (
                            (() => {
                                const monthOrder = ['June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April', 'General'];
                                const groups = [...student.attendance.monthly];
                                groups.sort((a, b) => monthOrder.indexOf(a.month || '') - monthOrder.indexOf(b.month || ''));
                                const last = groups[groups.length - 1];
                                return (
                                    <>
                                        {groups.map((a, idx) => (
                                            <div key={idx} className="mb-2">
                                                <p className="font-medium">{a.month || 'General'}</p>
                                                <p className="ml-4" >Present: {a.present}, Absent: {a.absent}, Total: {a.total}</p>
                                            </div>
                                        ))}
                                        <div className="mt-2 p-2 bg-gray-100 rounded">
                                            <p className="font-semibold">Latest ({last.month || 'General'}) totals:</p>
                                            <p className="ml-2">Present: {last.present}, Absent: {last.absent}, Total: {last.total}</p>
                                            {last.total > 0 && (
                                                <p className="ml-2">Percentage: {((last.present / last.total) * 100).toFixed(1)}%</p>
                                            )}
                                        </div>
                                    </>
                                );
                            })()
                        ) : (
                            <>
                                <p>Present: {student.attendance.present}</p>
                                <p>Absent: {student.attendance.absent}</p>
                                <p>Total days: {student.attendance.total}</p>
                                {student.attendance.total > 0 && (
                                    <p>Percentage: {((student.attendance.present / student.attendance.total) * 100).toFixed(1)}%</p>
                                )}
                            </>
                        )}
                    </div>
                )}

                {/* marks added by teacher */}
                {student.marks && (
                    <div className="mt-8">
                        <h2 className="text-2xl font-semibold mb-4">Exam Marks</h2>
                        {['monthly', 'quarterly', 'halfYearly', 'annual'].map(cat => {
                            const entries = student.marks[cat];
                            if (!entries || entries.length === 0) return null;
                            return (
                                <div key={cat} className="mb-6">
                                    <h3 className="text-xl font-medium capitalize mb-2">
                                        {cat === 'monthly' ? 'Monthly Tests (20)' :
                                            cat === 'quarterly' ? 'Quarterly Exam (100)' :
                                                cat === 'halfYearly' ? 'Half-Yearly Exam (100)' :
                                                    'Annual Exam (100)'}
                                    </h3>
                                    <div className="space-y-1">
                                        {cat === 'monthly' ? (
                                            (() => {
                                                // build groups; unnamed months each get own group
                                                const groups = [];
                                                const seen = {};
                                                let generalGroup = null;
                                                entries.forEach((e) => {
                                                    const mon = e.month || '';
                                                    if (mon) {
                                                        if (!seen[mon]) {
                                                            seen[mon] = { month: mon, items: [] };
                                                            groups.push(seen[mon]);
                                                        }
                                                        seen[mon].items.push(e);
                                                    } else {
                                                        if (!generalGroup) {
                                                            generalGroup = { month: 'General', items: [] };
                                                            groups.push(generalGroup);
                                                        }
                                                        generalGroup.items.push(e);
                                                    }
                                                });
                                                const monthOrder = ['June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April', 'General'];
                                                groups.sort((a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month));
                                                return groups.map((grp, gi) => (
                                                    <div key={gi} className="mb-2">
                                                        <p className="font-semibold">{grp.month}</p>
                                                        {grp.items.map((m, idx) => (
                                                            <p key={idx} className="p-1 border rounded ml-2">
                                                                {m.month ? `${m.month} - ` : ''}{m.subject}: {m.totalMarks}
                                                            </p>
                                                        ))}
                                                    </div>
                                                ));
                                            })()
                                        ) : (
                                            entries.map((m, idx) => (
                                                <p key={idx} className="p-1 border rounded">
                                                    {m.subject}: {m.totalMarks}
                                                </p>
                                            ))
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;
