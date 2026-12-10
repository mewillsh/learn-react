import { useState,useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import HomeSkeleton from "./HomeSkeleton";

function Protect({Authenticate = true , children}){
    const authStatus = useSelector((state)=>state.auth.status)
    const [loading,setLoading] = useState(true)
    const navigate = useNavigate()
    console.log({
  Authenticate,
  authStatus,
  loading
})

    useEffect(()=>{
        if(Authenticate){
            if(!authStatus){
                navigate('/login')
                return;
            }
        }
        else{
            if(authStatus){
                console.log("redirecting to home")
                navigate('/')
                return;
            }
        }
        setLoading(false)
    },[navigate,authStatus,Authenticate])
    return (
        loading ? <HomeSkeleton/> : <>{children}</>
    )
}

export default Protect;