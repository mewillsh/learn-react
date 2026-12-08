# PostForm Quick Revision Notes

## Purpose

`PostForm` is used for both:

- Creating a new post
- Updating an existing post

The existence of `post` determines the mode.

```js
if (post) {
  // Update mode
} else {
  // Create mode
}
```

---

# React Hook Form

## Setup

```js
const {
  register,
  handleSubmit,
  control,
  watch,
  setValue,
  getValues
} = useForm(...)
```

### Important Functions

| Function | Purpose |
|----------|----------|
| `register()` | Registers input field with React Hook Form |
| `handleSubmit()` | Handles form submission and validation |
| `watch()` | Watches form value changes |
| `setValue()` | Programmatically updates a field value |
| `getValues()` | Reads current form values |
| `control` | Used for controlled components like RTE |

---

# Default Values

```js
useForm({
  defaultValues: {
    title: post?.title || "",
    content: post?.content || "",
    status: post?.status || "active",
    slug: post?.slug || ""
  }
})
```

### Purpose

- Prefills form while editing
- Sets initial values for create form

---

# Register Fields

```js
register("title")
register("slug")
register("image")
register("status")
```

### Notes

- `register()` adds fields to React Hook Form state.
- Fields can be registered even if absent in `defaultValues`.

Example:

```js
register("image")
```

Adds:

```js
image: undefined
```

to form state.

---

# Slug Generation

## Slug Transform

```js
const slugTransform = useCallback(
  (value) => slug(value),
  []
)
```

### Example

```txt
My First Blog
```

becomes

```txt
my-first-blog
```

---

# useCallback

```js
useCallback(fn, [])
```

### Purpose

Memoizes function reference.

Without it:

```js
slugTransform
```

would be recreated on every render.

---

# Auto Update Slug

## Watch Subscription

```js
useEffect(() => {
  const subscribe = watch((value, { name }) => {
    if (name === "title") {
      setValue(
        "slug",
        slugTransform(value.title),
        { shouldValidate: true }
      );
    }
  });

  return () => subscribe.unsubscribe();
}, [watch, slugTransform, setValue]);
```

### Flow

```txt
User types title
        ↓
watch detects change
        ↓
name === "title"
        ↓
slugTransform()
        ↓
setValue("slug")
        ↓
slug updates automatically
```

### Callback Arguments

```js
watch((value, { name }) => {})
```

#### value

Contains all form values.

```js
{
  title,
  slug,
  content,
  status,
  image
}
```

#### name

Contains changed field name.

```js
"title"
```

```js
"status"
```

```js
"image"
```

etc.

---

# Cleanup

```js
return () => subscribe.unsubscribe();
```

### Purpose

Removes watcher when component unmounts.

Prevents memory leaks.

---

# Create Post Flow

```txt
Submit
   ↓
Upload Image
   ↓
Get file ID
   ↓
Add featuredImage
   ↓
Create Post
   ↓
Navigate to Post
```

Code:

```js
const file = await UploadPostImage(...)

data.featuredImage = file.$id

createPost({
  ...data,
  userId: userData.$id
})
```

---

# Update Post Flow

```txt
Upload New Image (optional)
          ↓
Update DB
          ↓
Delete Old Image
          ↓
Navigate
```

Code:

```js
const postData = { ...data }

if (file) {
  postData.featuredImage = file.$id
}

const dbPost = await UpdatePost(
  post.$id,
  postData
)

if (file && dbPost) {
  await DeletePostImage(
    post.featuredImage
  )
}
```

---

# Why Delete Old Image After DB Update?

Correct:

```txt
Upload New Image
      ↓
Update Database
      ↓
Delete Old Image
```

Wrong:

```txt
Upload New Image
      ↓
Delete Old Image
      ↓
DB Update Fails ❌
```

Reason:

Database may still point to deleted image.

---

# File Upload

```js
data.image[0]
```

### Why `[0]`?

File input returns:

```js
FileList
```

Example:

```js
data.image = [
  File
]
```

First file:

```js
data.image[0]
```

---

# Conditional Validation

```js
register("image", {
  required: !post
})
```

### Create Mode

```js
required: true
```

Image mandatory.

### Update Mode

```js
required: false
```

Image optional.

---

# RTE (Rich Text Editor)

```js
<RTE
  name="content"
  control={control}
  defaultValue={getValues("content")}
/>
```

### Why control?

RTE is a controlled component.

React Hook Form uses:

```js
control
```

to manage its value.

---

# Navigation

```js
navigate(`/post/${dbPost.$id}`)
```

### Purpose

Redirect user to newly created/updated post page.

---

# React Hooks Used

## useSelector

```js
const userData = useSelector(
  (state) => state.auth.userData
)
```

Gets logged-in user from Redux.

---

## useNavigate

```js
const navigate = useNavigate()
```

Programmatic navigation.

---

## useEffect

```js
useEffect(...)
```

Used for watch subscription setup and cleanup.

---

## useCallback

```js
useCallback(...)
```

Used to memoize slug generation function.

---

# Important Interview Points

### watch()

- Watches form changes.
- Can watch specific field or entire form.
- Returns subscription object when callback used.

### setValue()

- Updates field programmatically.
- Can trigger validation.

```js
setValue(
  "slug",
  value,
  {
    shouldValidate: true
  }
)
```

### register()

- Registers fields with React Hook Form.
- Tracks value, validation, touched state, errors.

### handleSubmit()

- Validates form.
- Passes valid form data to submit handler.

### unsubscribe()

- Stops watch listener.
- Used in cleanup function.

---

# Overall Flow

```txt
PostForm Mounts
      ↓
useForm Initializes
      ↓
watch Subscribes
      ↓
User Types Title
      ↓
Slug Auto Generated
      ↓
User Submits Form
      ↓
Image Uploaded
      ↓
Create/Update Post
      ↓
Delete Old Image (Update Only)
      ↓
Navigate to Post Page
```