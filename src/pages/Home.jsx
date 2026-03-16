import React from 'react'
import MainBanner from '../components/MainBanner'
import Teachers from '../components/Teachers'

import NewsLetter from '../components/NewsLetter'
import StudentDashboard from '../components/StudentDashboard'

const Home = () => {
  return (
    <div className='mt-10'>
      <MainBanner />
      <Teachers />
      <StudentDashboard />
      <NewsLetter />
    </div>
  )
}

export default Home