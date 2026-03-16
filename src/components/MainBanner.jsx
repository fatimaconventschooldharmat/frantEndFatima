import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const MainBanner = () => {
    return (
        <div className='relative'>
            <img src={assets.banner_big} alt="" className='w-full hidden md:block' />
            <img src={assets.banner_small} alt="" className='w-full md:hidden' />

        </div>
    )
}

export default MainBanner