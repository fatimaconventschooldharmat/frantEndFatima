
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import React from 'react'

const Navbar = () => {
    const [open, setOpen] = React.useState(false)
    const [notificationCount, setNotificationCount] = React.useState(0)
    const { user, setUser, setShowUserLogin, navigate, axios } = useAppContext();

    React.useEffect(() => {
        const fetchNotificationCount = async () => {
            try {
                const { data } = await axios.get('/api/notification/get');
                if (data.success && data.notifications) {
                    setNotificationCount(data.notifications.length);
                }
            } catch (_err) {
                console.log('Notifications fetch error (non-critical)', _err);
            }
        };
        fetchNotificationCount();
    }, [axios]);

    const logout = async () => {
        try {
            const { data } = await axios.get('/api/user/logout');
            if (data.success) {
                toast.success(data.message);
                setUser(null);
                navigate('/');
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            toast.error(error.message);
        }

    }




    return (
        <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            <NavLink to="/" onClick={() => setOpen(false)}>
                <img className="h-9" src={assets.logo} alt="dummyColouredLogo" />
            </NavLink>

            <div className="hidden sm:flex items-center gap-8">
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/teachers'> Teachers</NavLink>
                <NavLink to='/classes'> Classes</NavLink>
                <NavLink to='/teacher'> Teacher</NavLink>
                <NavLink to='/contact'>Contact</NavLink>
                {localStorage.getItem('studentToken') ? (
                    <NavLink to='/student/dashboard'>My Dashboard</NavLink>
                ) : (
                    <NavLink to='/student/login'>Student Login</NavLink>
                )}



                <div onClick={() => navigate("/notify")} className="relative cursor-pointer">
                    <img src={assets.nav_cart} alt="cart" className='w-7 opacity-80' />
                    <button className="absolute -top-2 -right-3 text-xs text-white bg-red-600 w-[18px] h-[18px] rounded-full">{notificationCount}</button>
                </div>

                {!user ? (<button onClick={() => setShowUserLogin(true)} className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full">
                    Login
                </button>) :

                    (
                        <div className='relative group '>
                            <img src={user.avatar ? user.avatar : assets.profile_icon} alt="" className='w-8' />
                            <ul className='hidden group-hover:block absolute top-full right-0 bg-white shadow border border-gray-200 rounded-md text-sm w-30 py-2.5 z-50'>
                                <li onClick={() => navigate("classes")} className='p-1.5 pl-3 hover:bg-primary/10 cursor-pointer'> All Classes</li>
                                <li onClick={logout} className='p-1.5 pl-3 hover:bg-primary/10 cursor-pointer'>Logout</li>
                            </ul>
                        </div>
                    )}
            </div>


            <div className='flex items-center gap-6 sm:hidden'>
                <div onClick={() => navigate("/notify")} className="relative cursor-pointer">
                    <img src={assets.nav_cart} alt="notify" className='w-6 opacity-80' />
                    <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">{notificationCount}</button>
                </div>

                <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" >
                    {/* Menu Icon SVG */}
                    <img src={assets.menu_icon} alt="" className='h-8' />
                </button>

            </div>




            {/* Mobile Menu */}
            {open && (
                <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm z-50 md:hidden`}>
                    <NavLink to='/' onClick={() => setOpen(false)}>Home</NavLink>
                    <NavLink to='/teachers' onClick={() => setOpen(false)}>All Teachers</NavLink>
                    <NavLink to='/teacher' onClick={() => setOpen(false)}>Teacher</NavLink>
                    {user &&
                        <NavLink to='/classes' onClick={() => setOpen(false)}>All Classes</NavLink>
                    }
                    <NavLink to='/contact' onClick={() => setOpen(false)}>Contact</NavLink>
                    {localStorage.getItem('studentToken') ? (
                        <NavLink to='/student/dashboard' onClick={() => setOpen(false)}>My Dashboard</NavLink>
                    ) : (
                        <NavLink to='/student/login' onClick={() => setOpen(false)}>Student Login</NavLink>
                    )}
                    {!user ? (
                        <button onClick={() => {
                            setOpen(false);
                            setShowUserLogin(true);
                        }} className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm">
                            Login
                        </button>) : (
                        <button onClick={logout} className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm">
                            LogOut
                        </button>
                    )}

                </div>
            )}

        </nav>
    )
}

export default Navbar