import React from 'react'
import { Link } from 'react-router-dom'
import { classesData } from '../assets/assets'

const Classes = () => {


    return (
        <div className="mt-8">
            <p className="text-2xl md:text-3xl font-medium">Classes</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
                {classesData.map((cls, i) => (
                    <Link
                        key={cls.id || cls.path || i}
                        to={cls.path ? `/classes/${cls.path}` : '#'}
                        className="group block p-4 rounded-lg hover:shadow-md transition-shadow"
                        style={{ backgroundColor: cls.bgColor || '#fff' }}
                    >
                        <div className="flex items-center gap-4">
                            <img
                                src={cls.image}
                                alt={cls.title || cls.name}
                                className="w-20 h-20 md:w-24 md:h-24 object-cover rounded"
                            />
                            <div>
                                <h3 className="text-lg font-semibold">{cls.title || cls.name}</h3>
                                {cls.teacher && <p className="text-sm text-gray-600">{cls.teacher}</p>}
                                {cls.schedule && <p className="text-sm text-gray-500 mt-2">{cls.schedule}</p>}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Classes
