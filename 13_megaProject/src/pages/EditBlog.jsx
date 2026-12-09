import configService from "../appwrite/config/config";
import { useState,useEffect } from "react";
import {useNavigate , useParams} from "react-router-dom"
import { Container, PostForm} from "../components";
function EditBlog(){
    const [post,setPost] = useState()
    const {slug} = useParams()
    const navigate = useNavigate()
    useEffect(()=>{
        configService.getPost(slug).then((result)=>setPost(result)).catch(()=>navigate("/"))
    },[post,slug])
    return(
        <Container>
            <PostForm post={post}/>
        </Container>
    )
}

export default EditBlog;