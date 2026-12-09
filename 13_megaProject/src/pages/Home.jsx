import configService from "../appwrite/config/config";
import { Card, Container, EmptyState } from "../components";
import { useState, useEffect } from "react";

function Home() {
    const [post, setPost] = useState([])

    useEffect(() => {
        configService.getAllPost([])
            .then((result) => {
                if (result) {
                    setPost(result.rows)
                }
            })
    }, [])
    {
        if (post.length > 0) {
            return (
                <Container>
                    <div className="flex flex-wrap">
                        {
                            post.map((curr) => (
                                <Card title={curr.title}
                                    featuredImage={curr.featuredImage}
                                    $id={curr.$id}
                                    key={curr.$id} />
                            ))
                        }
                    </div>
                </Container>
            )
        }
        else {
            return(
            <Container>
                <EmptyState />
            </Container>
            )
        }
    }
}

export default Home