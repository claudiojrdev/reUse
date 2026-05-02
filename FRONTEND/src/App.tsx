import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import UserPage from './pages/UserPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import SearchPage from './pages/SearchPage'
import { Footer } from './components/ui/Footer'

import DescartePage from './pages/DescartePage'
import ProfilePage from './pages/ProfilePage'

function App() {

  return (
    <>
      <NavBar/>
      <main>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/user" element={<UserPage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/signup" element={<SignupPage/>}/>
          <Route path="/search" element={<SearchPage/>}/>
          <Route path="/descarte" element={<DescartePage/>}/> 
          <Route path="/perfil/:id" element={<ProfilePage/>}/>
        </Routes>
      </main>
      <Footer/>
    </>
  )
}

export default App
