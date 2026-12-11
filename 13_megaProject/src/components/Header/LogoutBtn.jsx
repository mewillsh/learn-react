import AuthService from "../../appwrite/auth/auth"
import { logout } from "../../store/authSlice"
import { useDispatch } from "react-redux"
import { emptyPost } from "../../store/postSlice"
function LogOutBtn(){
    const dispath = useDispatch()
    const logoutHandler = ()=>{
        AuthService.logOut().then(()=>{
            dispath(logout())
            dispath(emptyPost())
        })
}
    return(
        <>
        <button onClick={logoutHandler} className="px-4 py-2 bg-red-500 text-white 
        rounded-md hover:bg-red-600 transition-colors duration-200">Logout</button>
        </>
    )
}

export {LogOutBtn}