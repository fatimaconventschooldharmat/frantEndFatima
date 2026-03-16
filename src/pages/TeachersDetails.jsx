
import { Link, useParams } from "react-router-dom";
import { teachersDetails } from "../assets/assets";
import React from "react";


// const TeachersDetails = () => {
// const { category } = useParams();

// const searchCategory = category ? teachersDetails.find((item) => item.path && item.path.toLowerCase() === category.toLowerCase()) : null;

// if (!searchCategory) {
//     return <div className="mt-12">Teacher not found</div>;
// }




//     return (
//         <div className="mt-12">


//             <div className="flex flex-col md:flex-row gap-16 mt-4">
//                 <div className="flex gap-3">


//                     <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
//                         <img src={searchCategory.image} alt="Selected product" className="w-full h-full object-cover group-hover:scale-108 transition" />
//                     </div>
//                 </div>

//                 <div className="text-sm w-full md:w-1/2">
//                     <h1 className="text-3xl font-medium">{searchCategory.name}</h1>


//                     <div className="mt-6">

//                         <p className="text-2xl font-medium">Subject :  {searchCategory.subject}</p>
//                         <p className="text-base font-medium mt-2">Education :  {searchCategory.Education}</p>
//                         <p className="text-base font-medium mt-2">Experience :  {searchCategory.Experience}</p>
//                         <p className="text-base font-medium mt-2">Address :  {searchCategory.Address}</p>
//                         <p className="text-base font-medium mt-2">Contact :  {searchCategory.contact}</p>


//                     </div>

// <p className="text-base font-medium mt-6">About Teacher</p>
// <ul className="list-disc ml-4 text-gray-500/90">
//     {(searchCategory.about || []).map((desc, index) => (
//         <li key={index}>{desc}</li>
//     ))}
// </ul>


//                 </div>
//             </div>
//             {/* Related Products */}

//         </div>
//     );
// };
// export default TeachersDetails





const TeachersDetails = () => {
    const [visible, setVisible] = React.useState(false);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });
    const divRef = React.useRef(null);

    const handleMouseMove = (e) => {
        const bounds = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
    };

    const { category } = useParams();

    const searchCategory = category ? teachersDetails.find((item) => item.path && item.path.toLowerCase() === category.toLowerCase()) : null;

    if (!searchCategory) {
        return <div className="mt-12">Teacher not found</div>;
    }

    return (
        <div className="mt-8 items-center justify-center flex">
            <div ref={divRef} onMouseMove={handleMouseMove} onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}
                className="relative w-full items-center rounded-xl p-px bg-gray-900 backdrop-blur-md text-gray-800 overflow-hidden shadow-lg cursor-pointer"
            >
                <div className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-300 size-60 absolute z-0 transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
                    style={{ top: position.y - 120, left: position.x - 120, }}
                />

                <div className="relative z-10 bg-gray-900/75 p-6 h-full w-full rounded-[11px] flex flex-col items-center justify-center text-center">
                    <img src={searchCategory.image} alt="Profile Avatar" className="w-24 h-24 rounded-full shadow-md my-4" />
                    <h2 className="text-2xl font-bold text-white mb-1">{searchCategory.name}</h2>
                    <p className="text-2xl font-medium text-gray-400">Subject :  {searchCategory.subject}</p>
                    <p className="text-base font-medium text-gray-400 mt-2">Education :  {searchCategory.Education}</p>
                    <p className="text-base font-medium text-gray-400 mt-2">Address :  {searchCategory.Address}</p>
                    <p className="text-base font-medium text-gray-400 mt-2">Contact :  {searchCategory.contact}</p>

                    <ul className="list-disc ml-4 text-gray-500/90">
                        {(searchCategory.about || []).map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>
                    <div className="flex space-x-4 mb-4 text-xl text-slate-400">
                        <a href="#" target="_blank" className='hover:-translate-y-0.5 transition'>
                            <svg className="size-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z" clipRule="evenodd" />
                            </svg>
                        </a>
                        <a href="#" target="_blank" className='hover:-translate-y-0.5 transition'>
                            <svg className="size-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z" clipRule="evenodd" />
                                <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
                            </svg>
                        </a>
                        <a href="#" target="_blank" className='hover:-translate-y-0.5 transition'>
                            <svg className="size-7" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M22 5.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.343 8.343 0 0 1-2.605.981A4.13 4.13 0 0 0 15.85 4a4.068 4.068 0 0 0-4.1 4.038c0 .31.035.618.105.919A11.705 11.705 0 0 1 3.4 4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 6.1 13.635a4.192 4.192 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 2 18.184 11.732 11.732 0 0 0 8.291 20 11.502 11.502 0 0 0 19.964 8.5c0-.177 0-.349-.012-.523A8.143 8.143 0 0 0 22 5.892Z" clipRule="evenodd" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TeachersDetails;