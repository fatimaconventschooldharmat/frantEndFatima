
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home';
import { Toaster } from 'react-hot-toast';
import Footer from './components/Footer';
import { useAppContext } from './context/AppContext';
import Login from './components/Login';

import TeachersDetails from './pages/TeachersDetails';

import AddAddress from './pages/AddAddress';

import SellerLogin from './components/seller/SellerLogin';
import SellerLayout from './pages/seller/SellerLayout';
import TeacherLogin from './components/teacher/TeacherLogin';
import TeacherLayout from './pages/teacher/TeacherLayout';

import Loading from './components/Loading';
import Teachers from './components/Teachers';
import Classes from './components/Classes';
import ClassesDetails from './pages/ClassesDetails';
import AddStudent from './pages/seller/AddStudent';
import AddNotification from './pages/seller/AddNotification';
import StudentsList from './pages/seller/StudentsList';
import EditStudent from './pages/seller/EditStudent';
import NewsLetter from './components/NewsLetter';
import AuthSuccess from './components/AuthSuccess';
import StudentDetails from './pages/StudentDetails';
import Notify from './components/Notify';
import StudentLogin from './components/StudentLogin';
import StudentDashboard from './components/StudentDashboard';

const App = () => {
  const location = useLocation();
  const isSellerPath = location.pathname.includes('seller') || location.pathname.includes('teacher');
  const { showUserLogin, isSeller, isTeacher } = useAppContext();
  return (
    <div className='text-default min-h-screen text-gray-700 bg-white'>
      {isSellerPath ? null : <Navbar />}
      {showUserLogin ? <Login /> : null}
      <Toaster />
      <div className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/teachers' element={<Teachers />} />
          <Route path='/auth/success' element={<AuthSuccess />} />
          <Route path='/contact' element={<NewsLetter />} />
          <Route path='/classes' element={<Classes />} />
          <Route path='/classes/:class' element={<ClassesDetails />} />
          <Route path='/notify' element={<Notify />} />
          <Route path='/teachers/:category' element={<TeachersDetails />} />
          <Route path='/student/:id' element={<StudentDetails />} />
          <Route path='/student/login' element={<StudentLogin />} />
          <Route path='/student/dashboard' element={<StudentDashboard />} />

          <Route path='/add-address' element={<AddAddress />} />
          <Route path='/loader' element={<Loading />} />
          <Route path='/seller' element={isSeller ? <SellerLayout /> : <SellerLogin />} >
            <Route index element={isSeller ? <AddStudent /> : null} />
            <Route path="notifications" element={isSeller ? <AddNotification /> : null} />
            <Route path="students" element={isSeller ? <StudentsList /> : null} />
            <Route path="student/:id/edit" element={isSeller ? <EditStudent /> : null} />
          </Route>
          <Route path='/teacher' element={isTeacher ? <TeacherLayout /> : <TeacherLogin />} >
            <Route index element={isTeacher ? <StudentsList /> : null} />
            <Route path="students" element={isTeacher ? <StudentsList /> : null} />
            <Route path="student/:id/edit" element={isTeacher ? <EditStudent /> : null} />
          </Route>
        </Routes>
      </div>
      {!isSellerPath && <Footer />}
    </div>
  )
}

export default App