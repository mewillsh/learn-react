import configService from "../appwrite/config/config";
import { Card, Container, EmptyState, HomeSkeleton } from "../components";
import { useState, useEffect } from "react";
import { useSelector , useDispatch } from "react-redux";
import {setPosts} from "../store/postSlice"

function Home() {
    const [post, setPost] = useState([])
    const [loading, setLoading] = useState(true)
    const posts = useSelector((post)=>post.posts.postData)
    const dispatch = useDispatch()
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                if(posts.length==0){
                    const result = await configService.getAllPost([]);
                    console.log("Fetching the post from the database-----------------------------")
                    dispatch(setPosts(result.rows))
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [posts.length,dispatch]);

    if (loading) {
        return <HomeSkeleton />
    }
    if (posts.length === 0) {
        return (
            <Container>
                <EmptyState />
            </Container>
        )
    }
    return (

        <Container>
            <section className="py-8">
                <div className="mb-10">
                    <h1 className="text-4xl font-bold text-slate-900">
                        Explore Latest Articles
                    </h1>
                    <p className="mt-2 text-slate-600">
                        Discover insights, tutorials, career advice, and technology trends.
                    </p>
                </div>

                <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-3
      gap-6
    ">
                    {
                        posts.map((curr) => (
                            <Card title={curr.title}
                                featuredImage={curr.featuredImage}
                                slug={curr.slug}
                                key={curr.$id} />
                        ))
                    }
                </div>
            </section>
        </Container>
    )
}

export default Home