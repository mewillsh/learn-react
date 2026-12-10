import configService from "../appwrite/config/config";
import { Card, Container, EmptyState, HomeSkeleton } from "../components";
import { useState, useEffect } from "react";

function Home() {
    const [post, setPost] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const result = await configService.getAllPost([]);

                if (result) {
                    setPost(result.rows);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return <HomeSkeleton />
    }
    if (post.length === 0) {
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
                        post.map((curr) => (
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