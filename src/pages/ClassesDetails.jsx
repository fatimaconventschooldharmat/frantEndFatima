
import { Link, useParams } from "react-router-dom";

import { useAppContext } from "../context/AppContext";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { classesData } from "../assets/assets";


const ClassesDetails = () => {
    const { navigate } = useAppContext();

    const getStudentDetails = (id) => {
        navigate(`/student/${id}`);
    };




    const { class: className } = useParams();
    const [student, setStudent] = useState([]);

    const { axios } = useAppContext();

    const fetchOrders = async () => {
        try {
            const { data } = await axios.get('/api/student/students');
            if (data.success) {
                setStudent(data.students);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        fetchOrders();
    }, [])


    const searchClass = className ? classesData.find((item) => item.path && item.path.toLowerCase() === className.toLowerCase()) : null;


    if (!searchClass) {
        return <div className="mt-12">Class not found</div>;
    }




    return (
        <div className="mt-12 px-4 md:px-8 lg:px-16 max-w-5xl mx-auto">

            <div className="flex flex-col md:flex-row gap-8 md:gap-16 mt-4">

                <div className="text-sm w-full">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium">{searchClass.name}</h1>


                    <div className="mt-6">

                        <p className="text-xl md:text-2xl font-medium">Class teacher : {searchClass.teacher}</p>
                        <p className="text-base md:text-lg font-medium mt-2">Total Students : {searchClass.totalStudent}</p>



                    </div>

                    {/* Students List */}
                    {student.length > 0 && student.some((s) => s.classed && s.classed.toLowerCase() === className.toLowerCase()) && (
                        <div className="mt-10">
                            <h2 className="text-xl md:text-2xl font-medium mb-6">Students List - Total: {student.filter((s) => s.classed && s.classed.toLowerCase() === className.toLowerCase()).length}</h2>
                            {/* table for md and up */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="min-w-[600px] w-full border-collapse border border-gray-300">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="border border-gray-300 px-4 py-2 text-left">Scholar Number</th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">DOB</th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">Student Name</th>

                                            <th className="border border-gray-300 px-4 py-2 text-left">Mother Name</th>
                                            <th className="border border-gray-300 px-4 py-2 text-left">Father Name</th>

                                        </tr>
                                    </thead>
                                    <tbody>
                                        {student.filter((s) => s.classed && s.classed.toLowerCase() === className.toLowerCase()).map((s, index) => (
                                            <tr key={index} className="hover:bg-gray-50 cursor-pointer" onClick={() => getStudentDetails(s._id)}>
                                                <td className="border border-gray-300 px-4 py-2">{s.scholarNumber}</td>
                                                <td className="border border-gray-300 px-4 py-2">{s.dob}</td>
                                                <td className="border border-gray-300 px-4 py-2">{s.studentName}</td>
                                                <td className="border border-gray-300 px-4 py-2">{s.motherName}</td>
                                                <td className="border border-gray-300 px-4 py-2">{s.fatherName}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {/* cards for small screens */}
                            <div className="md:hidden space-y-4">
                                {student.filter((s) => s.classed && s.classed.toLowerCase() === className.toLowerCase()).map((s, index) => (
                                    <div key={index} onClick={() => getStudentDetails(s._id)} className="p-4 border rounded-lg shadow hover:bg-gray-50 cursor-pointer">
                                        <p><strong>Scholar No:</strong> {s.scholarNumber}</p>
                                        <p><strong>Name:</strong> {s.studentName}</p>
                                        <p><strong>DOB:</strong> {s.dob}</p>
                                        <p><strong>Mother:</strong> {s.motherName}</p>
                                        <p><strong>Father:</strong> {s.fatherName}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </div>
            {/* Related Products */}

        </div>
    );
};
export default ClassesDetails