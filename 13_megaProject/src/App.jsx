import { useState, useEffect } from 'react'
import './App.css'
import AuthService from './appwrite/auth/auth'
import { useDispatch } from 'react-redux'
import { login, logout } from './store/authSlice'
import { Header, Footer } from './components'
import Login from './components/Login'
import Signup from './components/Signup'
import PostForm from './components/postForm/PostForm'
function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()
  useEffect(() => {
    AuthService.getCurrentUser()
      .then((userData) => {
        if(userData){
          dispatch(login({userData}))
        }
        else{
          dispatch(logout())
        }})
      .finally(setLoading(false))
  }, [])
  return loading ? (
    <>
      <Header />
      loading the content
      <Footer />
    </>
  ) : (
    <>
      <Header />
      content got loaded successfully
      <Footer />
    </>
  )
}

export default App
