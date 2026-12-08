import { useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import configService from "../../appwrite/config/config";
import slug from 'slug'
import { Button, Input, RTE, Select } from "../index"

function PostForm({ post }) {
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    const { register, handleSubmit, control, watch, setValue,getValues } = useForm({
        defaultValues: {
            "title": post?.title || "",
            "content": post?.content || "",
            "status": post?.status || "active",
            "slug": post?.slug || ""
        }
    });
    const handleFormSubmit = async (data) => {
        if (post) {
            let file = data.image[0] ? await configService.UploadPostImage(data.image[0]) : null
            const postData = { ...data }
            if (file) {
                postData.featuredImage = file.$id
            }
            const dbPost = await configService.UpdatePost(post.$id, postData)
            if(file && dbPost){
                await configService.DeletePostImage(post.featuredImage)
            }
            if (dbPost) {
                navigate(`post/${dbPost.$id}`)
            }
        }
        else {
            let file = await configService.UploadPostImage(data.image[0])
            if (file) {
                let fileId = file.$id
                data.featuredImage = fileId
                const dbPost = await configService.createPost({ ...data,userId : userData.$id})
                if (dbPost) {
                    navigate(`post/${dbPost.$id}`)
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
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={configService.getFilePreview(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    )
}

export default PostForm