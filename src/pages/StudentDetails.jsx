import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const StudentDetails = () => {
    const { id } = useParams()
    const { axios } = useAppContext()
    const [student, setStudent] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStudentDetails = async () => {
            try {
                setLoading(true)
                const { data } = await axios.get(`/api/student/${id}`)
                if (data.success) {
                    setStudent(data.student)
                } else {
                    toast.error(data.message)
                }
            } catch (error) {
                toast.error(error.message || 'Failed to fetch student details')
            } finally {
                setLoading(false)
            }
        }

        if (id) {
            fetchStudentDetails()
        }
    }, [id, axios])

    if (loading) {
        return <div className='flex justify-center items-center h-screen text-xl'>Loading...</div>
    }

    if (!student) {
        return <div className='flex justify-center items-center h-screen text-xl text-red-600'>Student not found</div>
    }

    return (
        <div className='mt-12 px-4 md:px-8'>
            <div className='max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg'>
                <h1 className='text-3xl font-bold text-primary mb-8'>Student Details</h1>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {/* Left Column */}
                    <div className='space-y-6'>
                        <div>
                            <label className='block text-sm font-semibold text-gray-600 mb-2'>Scholar Number</label>
                            <p className='text-lg text-primary font-semibold'>{student.scholarNumber}</p>
                        </div>
                        {student.examNumber && (
                            <div>
                                <label className='block text-sm font-semibold text-gray-600 mb-2'>Exam Number</label>
                                <p className='text-lg text-primary font-semibold'>{student.examNumber}</p>
                            </div>
                        )}

                        <div>
                            <label className='block text-sm font-semibold text-gray-600 mb-2'>Student Name</label>
                            <p className='text-lg text-primary font-semibold'>{student.studentName}</p>
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-600 mb-2'>Date of Birth</label>
                            <p className='text-lg text-primary font-semibold'>{student.dob}</p>
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-600 mb-2'>Class</label>
                            <p className='text-lg text-primary font-semibold'>{student.classed}</p>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className='space-y-6'>
                        <div>
                            <label className='block text-sm font-semibold text-gray-600 mb-2'>Father Name</label>
                            <p className='text-lg text-primary font-semibold'>{student.fatherName}</p>
                        </div>

                        <div>
                            <label className='block text-sm font-semibold text-gray-600 mb-2'>Mother Name</label>
                            <p className='text-lg text-primary font-semibold'>{student.motherName}</p>
                        </div>

                        {student.email && (
                            <div>
                                <label className='block text-sm font-semibold text-gray-600 mb-2'>Email</label>
                                <p className='text-lg text-primary font-semibold'>{student.email}</p>
                            </div>
                        )}

                        {student.phone && (
                            <div>
                                <label className='block text-sm font-semibold text-gray-600 mb-2'>Phone</label>
                                <p className='text-lg text-primary font-semibold'>{student.phone}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Additional Info Section */}
                {student.address && (
                    <div className='mt-8 pt-8 border-t border-gray-300'>
                        <label className='block text-sm font-semibold text-gray-600 mb-2'>Address</label>
                        <p className='text-lg text-primary font-semibold'>{student.address}</p>
                    </div>
                )}

                {student.performance && student.performance.length > 0 && (
                    <div className='mt-8'>
                        <h2 className='text-2xl font-semibold mb-4'>Performance</h2>
                        <div className='space-y-2'>
                            {student.performance.map((sub, idx) => (
                                <p key={idx} className='p-2 border rounded'>
                                    {sub.subject}: {sub.totalMarks}
                                </p>
                            ))}
                        </div>
                    </div>
                )}

                {student.attendance && (
                    <div className='mt-8'>
                        <h2 className='text-2xl font-semibold mb-4'>Attendance</h2>
                        {student.attendance.monthly && student.attendance.monthly.length > 0 ? (
                            (() => {
                                const monthOrder = ['June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April', 'General'];
                                const groups = [...student.attendance.monthly];
                                groups.sort((a, b) => monthOrder.indexOf(a.month || '') - monthOrder.indexOf(b.month || ''));
                                const last = groups[groups.length - 1];
                                return (
                                    <>
                                        {groups.map((a, idx) => (
                                            <div key={idx} className='mb-2'>
                                                <p className='font-medium'>{a.month || 'General'}</p>
                                                <p className='ml-4'>Present: {a.present}, Absent: {a.absent}, Total: {a.total}</p>
                                            </div>
                                        ))}
                                        <div className='mt-2 p-2 bg-gray-100 rounded'>
                                            <p className='font-semibold'>Latest ({last.month || 'General'}) totals:</p>
                                            <p className='ml-2'>Present: {last.present}, Absent: {last.absent}, Total: {last.total}</p>
                                            {last.total > 0 && (
                                                <p className='ml-2'>Percentage: {((last.present / last.total) * 100).toFixed(1)}%</p>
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

                {student.marks && (
                    <div className='mt-8'>
                        <h2 className='text-2xl font-semibold mb-4'>Exam Marks</h2>
                        {['monthly', 'quarterly', 'halfYearly', 'annual'].map(cat => {
                            const entries = student.marks[cat];
                            if (!entries || entries.length === 0) return null;
                            return (
                                <div key={cat} className='mb-6'>
                                    <h3 className='text-xl font-medium capitalize mb-2'>
                                        {cat === 'monthly' ? 'Monthly Tests (20)' :
                                            cat === 'quarterly' ? 'Quarterly Exam (100)' :
                                                cat === 'halfYearly' ? 'Half-Yearly Exam (100)' :
                                                    'Annual Exam (100)'}
                                    </h3>
                                    <div className='space-y-1'>
                                        {cat === 'monthly' ? (
                                            (() => {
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
                                                    <div key={gi} className='mb-2'>
                                                        <p className='font-semibold'>{grp.month}</p>
                                                        {grp.items.map((m, idx) => (
                                                            <p key={idx} className='p-1 border rounded ml-2'>
                                                                {m.month ? `${m.month} - ` : ''}{m.subject}: {m.totalMarks}
                                                            </p>
                                                        ))}
                                                    </div>
                                                ));
                                            })()
                                        ) : (
                                            entries.map((m, idx) => (
                                                <p key={idx} className='p-1 border rounded'>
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
    )
}

export default StudentDetails