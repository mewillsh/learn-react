import { useState,useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Protect({Authenticate = true , children}){
    const authStatus = useSelector((state)=>state.auth.status)
    const [loading,setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(()=>{
        if(Authenticate){
            if(!authStatus){
                navigate('/login')
                return;
            }
        }
        else{
            if(authStatus){
                navigate('/')
                return;
            }
        }
        setLoading(false)
    },[navigate,authStatus,Authenticate])
    return (
        loading ? <h1>Loading</h1> : <>{children}</>
    )
}

export default Protect;