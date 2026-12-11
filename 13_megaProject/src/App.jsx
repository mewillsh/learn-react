import { useState, useEffect } from 'react'
import './App.css'
import AuthService from './appwrite/auth/auth'
import { useDispatch } from 'react-redux'
import { login, logout } from './store/authSlice'
import { Header, Footer, HomeSkeleton } from './components'
import { Outlet } from 'react-router-dom'
function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()
  useEffect(() => {
    AuthService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        }
        else {
          dispatch(logout())
        }
      })
      .finally(setLoading(false))
  }, [])
  if (loading) {
    return <HomeSkeleton/>;
  }
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default App
