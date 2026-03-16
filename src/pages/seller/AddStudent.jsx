import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useAppContext } from '../../context/AppContext';
import { classesData } from '../../assets/assets';


const AddStudent = () => {

    const [studentName, setStudentName] = useState('');
    const [motherName, setMotherName] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [classed, setClassed] = useState('');
    const [dob, setDob] = useState('');
    const [scholarNumber, setScholarNumber] = useState('');
    const [password, setPassword] = useState('');
    const { axios } = useAppContext();

    const onSubmitHandler = async (event) => {

        // Handle form submission logic here
        try {
            event.preventDefault();
            const studentData = {
                studentName,
                classed,
                motherName,
                fatherName,
                dob,
                scholarNumber,
                password,
            };
            // attach performance data from individual inputs
            // sellers no longer supply performance or attendance;
            // backend will default those fields appropriately
            const { data } = await axios.post('/api/student/add', studentData);

            if (data.success) {
                toast.success("Student added successfully");

                setStudentName('');
                setMotherName('');
                setFatherName('');
                setDob('');
                setScholarNumber('');
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(error.message);
        }
    }


    return (
        <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between ">
            <form onSubmit={onSubmitHandler} className="md:p-10 p-4 space-y-5 max-w-lg">

                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="student-name">Student Name</label>
                    <input onChange={(e) => setStudentName(e.target.value)} value={studentName} id="student-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="mother-name">Student Mother Name</label>
                    <input onChange={(e) => setMotherName(e.target.value)} value={motherName} id="mother-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />

                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label className="text-base font-medium" htmlFor="father-name">Student Father Name</label>
                    <input onChange={(e) => setFatherName(e.target.value)} value={fatherName} id="father-name" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />

                </div>

                <div className="flex items-center gap-5 flex-wrap">
                    <div className="flex flex-col gap-1 max-w-md">
                        <label className="text-base font-medium" htmlFor="dob">Student DOB</label>
                        <input onChange={(e) => setDob(e.target.value)} value={dob} id="dob" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />

                    </div>

                    <div className="w-full flex flex-col gap-1">
                        <label className="text-base font-medium" htmlFor="category">Class</label>
                        <select onChange={(e) => setClassed(e.target.value)} value={classed}
                            id="category" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40">
                            <option value="">Select Category</option>
                            {classesData.map((item, index) => (
                                <option key={index} value={item.path}>{item.path}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1 max-w-md">
                        <label className="text-base font-medium" htmlFor="scholar-number">Student Scholar Number</label>
                        <input onChange={(e) => setScholarNumber(e.target.value)} value={scholarNumber} id="scholar-number" type="text" placeholder="Type here" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                    </div>

                    <div className="flex flex-col gap-1 max-w-md">
                        <label className="text-base font-medium" htmlFor="password">Password (optional)</label>
                        <input onChange={(e) => setPassword(e.target.value)} value={password} id="password" type="text" placeholder="Leave blank to use scholar number" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" />
                    </div>
                </div>

                <button className="px-8 py-2.5 bg-primary text-white font-medium rounded cursor-pointer">ADD</button>

            </form>
        </div>
    );
}

export default AddStudent