import configService from "../appwrite/config/config";
import { useState,useEffect } from "react";
import {useNavigate , useParams} from "react-router-dom"
import { Container, PostForm, PostSkeleton} from "../components";
function EditBlog(){
    const [post,setPost] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()
    useEffect(()=>{
        configService.getPost(slug).then((result)=>setPost(result)).catch(()=>navigate("/"))
    },[slug,navigate])
    return(
        <Container>
            {
                post ? <PostForm post={post}/> :  <PostSkeleton/>
            }
            
        </Container>
    )
}

export default EditBlog;