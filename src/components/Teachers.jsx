import React from 'react';
import { useAppContext } from '../context/AppContext';
import { teachers } from '../assets/assets';


const Teachers = () => {
    const { navigate } = useAppContext();
    const teacherList = teachers || [];

    return (
        <div className='mt-16'>
            <p className='text-2xl md:text-3xl font-medium'> Teachers</p>
            <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 mt-6'>
                {teacherList.map((t, index) => (
                    <div
                        key={index}
                        className='group cursor-pointer py-6 px-4 rounded-lg flex flex-col items-center justify-center transform transition-transform duration-200 bg-white shadow'
                        onClick={() => {
                            navigate(`/teachers/${t.path}`);
                            scrollTo(0, 0);
                        }}
                    >
                        <div className='w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-2 overflow-hidden'>
                            <img src={t.image} alt={t.text} className='w-full h-full object-cover' />
                        </div>
                        <p className='text-sm font-medium mt-2'>{t.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default Teachers