import React from 'react'
import toast from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';

const NewsLetter = () => {
    const [whatsappnumber, setNumber] = React.useState("");
    const { axios, } = useAppContext();


    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const { data } = await axios.post(`/api/user/whatsapp`, { whatsappnumber });
            if (data.success) {

                toast.success(data.message);
                setNumber("");

            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error("Something went wrong!", error.message);
        }
    }

    return (

        <div className="flex flex-col items-center justify-center text-center space-y-2 mt-24 pb-14">
            <h1 className="md:text-4xl text-2xl font-semibold">Stay Updated with Fatima Convent </h1>
            <p className="md:text-lg text-gray-500/70 pb-8">
                Add in School WhatsApp Group to get the latest academic news, event schedules, and important announcements delivered straight to your inbox.
            </p>
            <form className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12">
                <input
                    onChange={(e) => setNumber(e.target.value)} value={whatsappnumber}
                    className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"
                    type="tel" // 'number' ki jagah 'tel' use karein taaki pattern kaam kare
                    placeholder="Enter your 10 digit WhatsApp number"
                    required
                    pattern="[0-9]{10}" // Strictly 10 digits (0-9)
                    title="Please enter exactly 10 digits"
                    onInput={(e) => {
                        // Agar user 10 se zyada type kare toh rokne ke liye
                        if (e.target.value.length > 10) {
                            e.target.value = e.target.value.slice(0, 10);
                        }
                    }}
                />
                <button type="submit" onClick={onSubmitHandler} className="md:px-10 px-6 h-full text-white bg-indigo-500 hover:bg-indigo-600 transition-all cursor-pointer rounded-md rounded-l-none">
                    Join
                </button>
            </form>
        </div>

    )
}

export default NewsLetter