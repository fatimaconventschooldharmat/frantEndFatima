import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppContext } from '../../context/AppContext';
import { classesData } from '../../assets/assets';

const monthOptions = ['June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April'];

const EditStudent = () => {
    const { id } = useParams();
    const { axios, isTeacher, } = useAppContext();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [studentData, setStudentData] = useState({
        studentName: '',
        motherName: '',
        fatherName: '',
        classed: '',
        dob: '',
        scholarNumber: '',
        examNumber: '',
        password: '',
        performance: [],
        attendance: {},
    });
    // individual subject marks (for seller editing only)
    const [hindiMarks, setHindiMarks] = useState(0);
    const [englishMarks, setEnglishMarks] = useState(0);
    const [mathsMarks, setMathsMarks] = useState(0);
    const [scienceMarks, setScienceMarks] = useState(0);
    const [socialScienceMarks, setSocialScienceMarks] = useState(0);
    const [urduMarks, setUrduMarks] = useState(0);
    // attendance (teacher only)
    const [attendancePresent, setAttendancePresent] = useState(0);
    const [attendanceAbsent, setAttendanceAbsent] = useState(0);
    // monthly attendance (teacher)
    const [attSelectedMonth, setAttSelectedMonth] = useState('');
    const [attendanceMonthly, setAttendanceMonthly] = useState({});
    // teacher mark categories
    const [selectedMonth, setSelectedMonth] = useState(monthOptions[0]);
    const [monthlyMarks, setMonthlyMarks] = useState({});
    const [quarterlyMarks, setQuarterlyMarks] = useState({});
    const [halfYearlyMarks, setHalfYearlyMarks] = useState({});
    const [annualMarks, setAnnualMarks] = useState({});

    useEffect(() => {
        const fetch = async () => {
            try {
                const url = isTeacher ? `/api/student/teacher/${id}` : `/api/student/${id}`;
                const { data } = await axios.get(url);
                if (data.success) {
                    const s = data.student;
                    setStudentData({
                        studentName: s.studentName || '',
                        motherName: s.motherName || '',
                        fatherName: s.fatherName || '',
                        classed: s.classed || '',
                        dob: s.dob || '',
                        scholarNumber: s.scholarNumber || '',
                        examNumber: s.examNumber || '',
                        password: '',
                        performance: s.performance || [],
                        attendance: s.attendance || {},
                    });
                    // populate marks by looking up each subject
                    const perf = s.performance || [];
                    const findMarks = subj => {
                        const obj = perf.find(p => p.subject.toLowerCase() === subj.toLowerCase());
                        return obj ? obj.totalMarks || 0 : 0;
                    };
                    setHindiMarks(findMarks('Hindi'));
                    setEnglishMarks(findMarks('English'));
                    setMathsMarks(findMarks('Maths'));
                    setScienceMarks(findMarks('Science'));
                    setSocialScienceMarks(findMarks('Social Science'));
                    setUrduMarks(findMarks('Urdu'));
                    // attendance (legacy)
                    setAttendancePresent(s.attendance?.present || 0);
                    setAttendanceAbsent(s.attendance?.absent || 0);
                    // monthly attendance
                    if (isTeacher) {
                        const aMonthly = {};
                        (s.attendance?.monthly || []).forEach(entry => {
                            const mon = entry.month || '';
                            aMonthly[mon] = {
                                present: entry.present || 0,
                                absent: entry.absent || 0,
                                total: entry.total || 0,
                            };
                        });
                        setAttendanceMonthly(aMonthly);
                        if (Object.keys(aMonthly).length > 0) {
                            setAttSelectedMonth(Object.keys(aMonthly)[0]);
                        }
                    }
                    // teacher marks
                    if (isTeacher) {
                        // reconstruct monthly marks grouped by month
                        const m = {};
                        (s.marks?.monthly || []).forEach(entry => {
                            const mon = entry.month || monthOptions[0];
                            if (!m[mon]) m[mon] = {};
                            m[mon][entry.subject] = entry.totalMarks || 0;
                        });
                        setMonthlyMarks(m);
                        // default selected month if available
                        if (Object.keys(m).length > 0) {
                            setSelectedMonth(Object.keys(m)[0]);
                        }
                        const subjects = ['Hindi', 'English', 'Maths', 'Science', 'Social Science', 'Urdu'];
                        const q = {}, h = {}, a = {};
                        const getMark = (cat, subj) => {
                            const arr = s.marks?.[cat] || [];
                            const obj = arr.find(m => m.subject.toLowerCase() === subj.toLowerCase());
                            return obj ? obj.totalMarks || 0 : 0;
                        };
                        subjects.forEach(sub => {
                            q[sub] = getMark('quarterly', sub);
                            h[sub] = getMark('halfYearly', sub);
                            a[sub] = getMark('annual', sub);
                        });
                        setQuarterlyMarks(q);
                        setHalfYearlyMarks(h);
                        setAnnualMarks(a);
                    }
                } else {
                    toast.error(data.message);
                    navigate(isTeacher ? '/teacher/students' : '/seller/students');
                }
            } catch (err) {
                console.error(err);
                toast.error('Failed to load student');
                navigate(isTeacher ? '/teacher/students' : '/seller/students');
            } finally {
                setLoading(false);
            }
        };
        if (id) fetch();
    }, [id, axios, navigate, isTeacher]);

    const handleChange = (field, value) => {
        setStudentData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...studentData };
            // sellers are not allowed to alter performance; remove it from payload
            if (!isTeacher) delete payload.performance;
            // attendance
            // include monthly if any
            if (isTeacher) {
                payload.attendance = { monthly: [] };
                Object.entries(attendanceMonthly).forEach(([mon, obj]) => {
                    payload.attendance.monthly.push({
                        month: mon,
                        present: Number(obj.present) || 0,
                        absent: Number(obj.absent) || 0,
                        total: Number(obj.total) || ((Number(obj.present) || 0) + (Number(obj.absent) || 0))
                    });
                });
            } else {
                payload.attendance = {
                    present: Number(attendancePresent) || 0,
                    absent: Number(attendanceAbsent) || 0,
                    total: (Number(attendancePresent) || 0) + (Number(attendanceAbsent) || 0),
                };
            }
            // teacher-specific mark categories
            if (isTeacher) {
                payload.marks = {
                    monthly: [],
                    quarterly: [],
                    halfYearly: [],
                    annual: [],
                };
                // monthlyMarks is keyed by month
                Object.entries(monthlyMarks).forEach(([mon, subjObj]) => {
                    Object.entries(subjObj).forEach(([sub, val]) => {
                        payload.marks.monthly.push({ month: mon, subject: sub, totalMarks: Number(val) || 0 });
                    });
                });
                const subjects = ['Hindi', 'English', 'Maths', 'Science', 'Social Science', 'Urdu'];
                subjects.forEach(sub => {
                    payload.marks.quarterly.push({ subject: sub, totalMarks: Number(quarterlyMarks[sub]) || 0 });
                    payload.marks.halfYearly.push({ subject: sub, totalMarks: Number(halfYearlyMarks[sub]) || 0 });
                    payload.marks.annual.push({ subject: sub, totalMarks: Number(annualMarks[sub]) || 0 });
                });
            }
            // neither seller nor teacher may modify examNumber from this form
            delete payload.examNumber;
            const url = isTeacher ? `/api/student/teacher/${id}` : `/api/student/${id}`;
            const { data } = await axios.put(url, payload);
            if (data.success) {
                toast.success('Updated successfully');
                navigate(isTeacher ? '/teacher/students' : '/seller/students');
            } else {
                toast.error(data.message);
            }
        } catch (err) {
            console.error(err);
            toast.error('Update failed');
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    return (
        <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between ">
            <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
                <h2 className="text-2xl font-bold mb-4">Edit Student</h2>
                {/* seller may only change scholar/password; teacher sees all details */}
                {isTeacher && (
                    <>
                        <div className="flex flex-col gap-1 max-w-md">
                            <label className="text-base font-medium" htmlFor="student-name">Student Name</label>
                            <input onChange={(e) => handleChange('studentName', e.target.value)} value={studentData.studentName} id="student-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" />
                        </div>
                        <div className="flex flex-col gap-1 max-w-md">
                            <label className="text-base font-medium" htmlFor="mother-name">Student Mother Name</label>
                            <input onChange={(e) => handleChange('motherName', e.target.value)} value={studentData.motherName} id="mother-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" />
                        </div>
                        <div className="flex flex-col gap-1 max-w-md">
                            <label className="text-base font-medium" htmlFor="father-name">Student Father Name</label>
                            <input onChange={(e) => handleChange('fatherName', e.target.value)} value={studentData.fatherName} id="father-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" />
                        </div>

                        <div className="flex items-center gap-5 flex-wrap">
                            <div className="flex flex-col gap-1 max-w-md">
                                <label className="text-base font-medium" htmlFor="dob">Student DOB</label>
                                <input onChange={(e) => handleChange('dob', e.target.value)} value={studentData.dob} id="dob" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" />
                            </div>

                            <div className="w-full flex flex-col gap-1">
                                <label className="text-base font-medium" htmlFor="category">Class</label>
                                <select onChange={(e) => handleChange('classed', e.target.value)} value={studentData.classed}
                                    id="category" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40">
                                    <option value="">Select Category</option>
                                    {classesData.map((item, index) => (
                                        <option key={index} value={item.path}>{item.path}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </>
                )}

                <div className="flex items-center gap-5 flex-wrap">
                    <div className="flex flex-col gap-1 max-w-md">
                        <label className="text-base font-medium" htmlFor="scholar-number">Student Scholar Number</label>
                        <input onChange={(e) => handleChange('scholarNumber', e.target.value)} value={studentData.scholarNumber} id="scholar-number" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                    </div>

                </div>

                {/* sellers only see existing marks in read-only form; they cannot edit anything else */}
                {!isTeacher && (
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Marks (read only)</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <p>Hindi: {hindiMarks}</p>
                            <p>English: {englishMarks}</p>
                            <p>Maths: {mathsMarks}</p>
                            <p>Science: {scienceMarks}</p>
                            <p>Social Science: {socialScienceMarks}</p>
                            <p>Urdu: {urduMarks}</p>
                        </div>
                    </div>
                )}
                {isTeacher && (
                    <>
                        {/* teacher marks sections */}
                        <h3 className="text-lg font-semibold">Monthly Test Marks (out of 20)</h3>
                        {/* summary of all months already entered */}
                        {Object.keys(monthlyMarks).length > 0 && (
                            <div className="mb-4">
                                {Object.entries(monthlyMarks).map(([mon, subjObj]) => (
                                    <div key={mon} className="mb-2">
                                        <p className="font-medium">{mon}:</p>
                                        <div className="grid grid-cols-2 gap-2 ml-4">
                                            {Object.entries(subjObj).map(([sub, val]) => (
                                                <p key={sub} className="text-sm">{sub}: {val}</p>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="flex items-center gap-4 mb-4">
                            <label className="text-base font-medium" htmlFor="month-select">Month</label>
                            <select
                                id="month-select"
                                value={selectedMonth}
                                onChange={e => setSelectedMonth(e.target.value)}
                                className="outline-none py-2 px-3 rounded border border-gray-500/40"
                            >
                                {monthOptions.map(m => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {['Hindi', 'English', 'Maths', 'Science', 'Social Science', 'Urdu'].map(sub => (
                                <div key={sub} className="flex flex-col gap-1">
                                    <label className="text-base font-medium" htmlFor={`monthly-${sub}`}>{sub}</label>
                                    <input
                                        id={`monthly-${sub}`}
                                        type="number"
                                        value={(monthlyMarks[selectedMonth] && monthlyMarks[selectedMonth][sub]) || 0}
                                        onChange={e => setMonthlyMarks(prev => ({
                                            ...prev,
                                            [selectedMonth]: {
                                                ...prev[selectedMonth],
                                                [sub]: e.target.value
                                            }
                                        }))}
                                        className="outline-none py-2 px-3 rounded border border-gray-500/40"
                                    />
                                </div>
                            ))}
                        </div>

                        <h3 className="text-lg font-semibold pt-4">Quarterly Exam Marks (out of 100)</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {['Hindi', 'English', 'Maths', 'Science', 'Social Science', 'Urdu'].map(sub => (
                                <div key={sub} className="flex flex-col gap-1">
                                    <label className="text-base font-medium" htmlFor={`quarterly-${sub}`}>{sub}</label>
                                    <input
                                        id={`quarterly-${sub}`}
                                        type="number"
                                        value={quarterlyMarks[sub] || 0}
                                        onChange={e => setQuarterlyMarks(prev => ({ ...prev, [sub]: e.target.value }))}
                                        className="outline-none py-2 px-3 rounded border border-gray-500/40"
                                    />
                                </div>
                            ))}
                        </div>

                        <h3 className="text-lg font-semibold pt-4">Half Yearly Exam Marks (out of 100)</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {['Hindi', 'English', 'Maths', 'Science', 'Social Science', 'Urdu'].map(sub => (
                                <div key={sub} className="flex flex-col gap-1">
                                    <label className="text-base font-medium" htmlFor={`halfYearly-${sub}`}>{sub}</label>
                                    <input
                                        id={`halfYearly-${sub}`}
                                        type="number"
                                        value={halfYearlyMarks[sub] || 0}
                                        onChange={e => setHalfYearlyMarks(prev => ({ ...prev, [sub]: e.target.value }))}
                                        className="outline-none py-2 px-3 rounded border border-gray-500/40"
                                    />
                                </div>
                            ))}
                        </div>

                        <h3 className="text-lg font-semibold pt-4">Annual Exam Marks (out of 100)</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {['Hindi', 'English', 'Maths', 'Science', 'Social Science', 'Urdu'].map(sub => (
                                <div key={sub} className="flex flex-col gap-1">
                                    <label className="text-base font-medium" htmlFor={`annual-${sub}`}>{sub}</label>
                                    <input
                                        id={`annual-${sub}`}
                                        type="number"
                                        value={annualMarks[sub] || 0}
                                        onChange={e => setAnnualMarks(prev => ({ ...prev, [sub]: e.target.value }))}
                                        className="outline-none py-2 px-3 rounded border border-gray-500/40"
                                    />
                                </div>
                            ))}
                        </div>

                        <h3 className="text-lg font-semibold pt-4">Attendance</h3>
                        {/* summary of existing monthly attendance */}
                        {Object.keys(attendanceMonthly).length > 0 && (
                            <div className="mb-4">
                                {Object.entries(attendanceMonthly).map(([mon, obj]) => (
                                    <div key={mon} className="mb-2">
                                        <p className="font-medium">{mon}:</p>
                                        <p className="ml-4">Present: {obj.present}, Absent: {obj.absent}, Total: {obj.total}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="flex items-center gap-4 mb-4">
                            <label className="text-base font-medium" htmlFor="att-month-select">Month</label>
                            <select id="att-month-select" value={attSelectedMonth} onChange={e => setAttSelectedMonth(e.target.value)} className="outline-none py-2 px-3 rounded border border-gray-500/40">
                                {monthOptions.map(m => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-base font-medium" htmlFor="attendance-present">Present</label>
                                <input
                                    id="attendance-present"
                                    type="number"
                                    value={(attendanceMonthly[attSelectedMonth]?.present) || ''}
                                    onChange={e => setAttendanceMonthly(prev => ({
                                        ...prev,
                                        [attSelectedMonth]: {
                                            ...prev[attSelectedMonth],
                                            present: e.target.value,
                                        }

                                    }
                                    ))}
                                    className="outline-none py-2 px-3 rounded border border-gray-500/40"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-base font-medium" htmlFor="attendance-absent">Absent</label>
                                <input
                                    id="attendance-absent"
                                    type="number"
                                    value={(attendanceMonthly[attSelectedMonth]?.absent) || ''}
                                    onChange={e => setAttendanceMonthly(prev => ({
                                        ...prev,
                                        [attSelectedMonth]: {
                                            ...prev[attSelectedMonth],
                                            absent: e.target.value,
                                        }
                                    }))}
                                    className="outline-none py-2 px-3 rounded border border-gray-500/40"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-base font-medium" htmlFor="attendance-total">Total</label>
                                <input
                                    id="attendance-total"
                                    type="number"
                                    value={(attendanceMonthly[attSelectedMonth]?.total) || ''}
                                    onChange={e => setAttendanceMonthly(prev => ({
                                        ...prev,
                                        [attSelectedMonth]: {
                                            ...prev[attSelectedMonth],
                                            total: e.target.value,
                                        }
                                    }))}
                                    className="outline-none py-2 px-3 rounded border border-gray-500/40"
                                />
                            </div>
                        </div>
                    </>
                )}
                <button className="px-8 py-2.5 bg-primary text-white font-medium rounded cursor-pointer">Update</button>
            </form>
        </div>
    );
};

export default EditStudent;
