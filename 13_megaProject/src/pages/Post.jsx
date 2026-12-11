import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import configService from "../appwrite/config/config";
import { Button, Container,PostSkeleton } from "../components";
import parse from "html-react-parser";
import { useSelector,useDispatch} from "react-redux";
import { setPosts } from "../store/postSlice";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();
    const posts = useSelector((state)=>state.posts.postData);
    let dispatch = useDispatch()

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            let result = posts.find((curr)=>curr.slug == slug)
            if(result)setPost(result)
            else navigate("/")
        } else navigate("/");
    }, [slug, navigate,posts]);

    const deletePost = async () => {
        let result = await configService.DeletePost(post.$id)
        if(result){
          let newPosts = posts.filter((curr)=>curr.$id!=post.$id)
        dispatch(setPosts(newPosts))
        if(result){
            await configService.DeletePostImage(post.featuredImage);
            navigate("/")
        }
        }
    };

return post ? (
  <article className="py-10">
    <Container>
      {/* Hero Image */}
      <div className="mb-8 overflow-hidden rounded-2xl border bg-white shadow-sm">
        <img
          src={configService.PreviewPostImage(post.featuredImage)}
          alt={post.title}
          className="w-full max-h-[500px] object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>

      {/* Header */}
      <div className="mx-auto max-w-4xl">
        <div className="flex items-start justify-between gap-4 mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            {post.title}
          </h1>

          {isAuthor && (
            <div className="flex gap-2 shrink-0">
              <Link to={`/post/${post.slug}/edit`}>
                <Button bgColor="bg-green-600">
                  Edit
                </Button>
              </Link>

              <Button
                bgColor="bg-red-600"
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to delete this post?"
                    )
                  ) {
                    deletePost();
                  }
                }}
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          {parse(post.content)}
        </div>
      </div>
    </Container>
  </article>
) : (
  <PostSkeleton />
);
}
