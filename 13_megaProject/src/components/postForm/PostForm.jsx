import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import configService from "../../appwrite/config/config";
import slug from 'slug'
import { Button, Input, RTE, Select } from "../index"
import { useSelector , useDispatch } from "react-redux";
import { setPosts } from "../../store/postSlice";

function PostForm({ post }) {
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    let catchePost = useSelector((state)=> state.posts.postData)
    const dispatch = useDispatch()
    const [loading,setLoading] = useState(true)
    const { register, handleSubmit, control, watch, setValue,getValues ,setError ,formState:{errors} } = useForm({
        defaultValues: {
            "title": post?.title || "",
            "content": post?.content || "",
            "status": post?.status || "active",
            "slug": post?.slug || ""
        }
    });
    const handleFormSubmit = async (data) => {
        if (post) {
          let existingPost = await configService.checkUnique(data.slug)
          if(existingPost && existingPost.rows[0].$id !== post.$id){
              setError("slug",{
                type:"manual",
                message:"Slug Should be Unique"
              })
              return;              
          }
            let file = data.image[0] ? await configService.UploadPostImage(data.image[0]) : null
            const postData = { ...data }
            if (file) {
                postData.featuredImage = file.$id
            }
            const dbPost = await configService.UpdatePost(post.$id, postData)
            if(dbPost){
                let result = catchePost.map((curr)=>curr.$id == dbPost.$id ? dbPost : curr)
                dispatch(setPosts(result))
            }
            if(file && dbPost){
                await configService.DeletePostImage(post.featuredImage)
            }
            if (dbPost) {
                navigate(`/post/${dbPost.slug}`)
            }
        }
        else {
            let existingPost = await configService.checkUnique(data.slug)
            if(existingPost.rows[0]){
              setError("slug",{
                type:"manual",
                message:"Slug Should be Unique"
              })
              return;
            }
            let file = await configService.UploadPostImage(data.image[0])
            if (file) {
                let fileId = file.$id
                data.featuredImage = fileId
                const dbPost = await configService.createPost({ ...data,userId : userData.$id,})
                if (dbPost) {
                  const updatedPost = [...catchePost,dbPost]
                  dispatch(setPosts(updatedPost))
                  navigate(`/post/${dbPost.slug}`)
                }
            }
        }
    }
    const slugTransform = useCallback((value) => {
        return slug(value)
    }, [])
    //value inside callback
    // watch((allFormData, changedFieldInfo) => {
    //     console.log(allFormData);
    //     console.log(changedFieldInfo.name);
    // });
    useEffect(() => {
        let subscribe = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });
        return ()=> subscribe.unsubscribe();
    }, [watch, slugTransform, setValue])

    return (
  <div className="max-w-7xl mx-auto px-4 py-8">
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-slate-900">
        {post ? "Edit Post" : "Create Post"}
      </h1>
      <p className="mt-2 text-slate-500">
        {post
          ? "Update your article and publish changes."
          : "Write and publish a new article."}
      </p>
    </div>

    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="grid grid-cols-1 lg:grid-cols-3 gap-8"
    >
      {/* Content Section */}
      <div className="lg:col-span-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-800">
            Article Details
          </h2>

          <Input
            label="Title"
            placeholder="Enter post title..."
            className="mb-5"
            {...register("title", { required: true })}
          />
          <div>
          <Input
            label="Slug"
            placeholder="auto-generated-slug"
            className="mb-5"
            {...register("slug", { required: true })}
            onInput={(e) => {
              setValue(
                "slug",
                slugTransform(e.currentTarget.value),
                { shouldValidate: true }
              );
            }}
          />
            {errors.slug && (
              <p className="mt-1 text-sm text-red-500">
                {errors.slug.message}
              </p>
            )}
          </div>

          <div className="mt-6">
            <RTE
              label="Content"
              name="content"
              control={control}
              defaultValue={getValues("content")}
            />
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div>
        <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-800">
            Publishing
          </h2>

          <Input
            label="Featured Image"
            type="file"
            accept="image/png,image/jpg,image/jpeg,image/gif,image/webp"
            className="mb-5"
            {...register("image", {
              required: !post,
            })}
          />

          {post && (
            <div className="mb-6">
              <p className="mb-2 text-sm font-medium text-slate-700">
                Current Image
              </p>

              <img
                src={configService.PreviewPostImage(
                  post.featuredImage
                )}
                alt={post.title}
                className="
                  h-52
                  w-full
                  rounded-xl
                  object-cover
                  border
                  border-slate-200
                "
              />
            </div>
          )}

          <Select
            options={["active", "inactive"]}
            label="Status"
            className="mb-6"
            {...register("status", {
              required: true,
            })}
          />

          <Button
            type="submit"
            className={`
              w-full
              py-3
              rounded-lg
              font-medium
              text-white
              transition
              ${
                post
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-blue-600 hover:bg-blue-700"
              }
            `}
          >
            {post ? "Update Post" : "Publish Post"}
          </Button>
        </div>
      </div>
    </form>
  </div>
);

}

export default PostForm