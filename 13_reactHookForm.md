# React Revision Notes

## 1. useId Hook

### Purpose
Generates a unique and stable ID for accessibility.

### Why use it?
Connects a `<label>` to an `<input>` or `<select>`.

```jsx
const id = useId();

<label htmlFor={id}>Email</label>
<input id={id} />
```

### Benefits
- Unique ID for every component instance.
- Prevents duplicate IDs.
- Improves accessibility.

---

## 2. Custom Input Component

### Goal
Create a reusable input component.

```jsx
<Input
  label="Email"
  type="email"
  placeholder="Enter Your Email"
/>
```

### Important Concepts

#### Component Composition
Parent components can reuse Input everywhere.

#### Props Destructuring

```jsx
function Input({
  label,
  className="",
  type="text",
  ref,
  ...props
})
```

- `label` → text for label.
- `type` → input type.
- `className` → extra styling from parent.
- `ref` → direct DOM access.
- `...props` → remaining props.

#### Spread Props

```jsx
<input {...props} />
```

Allows passing:

```jsx
placeholder
value
onChange
register()
disabled
```

without declaring each prop manually.

#### Ref Forwarding (React 19)

```jsx
ref={ref}
```

Allows parent to access DOM node.

Example:

```jsx
inputRef.current.focus()
```

---

## 3. Custom Select Component

### Goal

Reusable dropdown component.

```jsx
<Select
  label="Category"
  options={["Tech","Travel","Food"]}
/>
```

### Optional Chaining

```jsx
options?.map(...)
```

Prevents crash when options is undefined.

### Dynamic Rendering

```jsx
options.map((item) => (
  <option key={item}>
    {item}
  </option>
))
```

React creates option elements for each item.

### Key Prop

```jsx
key={item}
```

Used by React reconciliation algorithm to track elements.

---

# React Hook Form

## useForm()

```jsx
const {
 register,
 handleSubmit,
 formState: { errors, isSubmitting }
} = useForm();
```

### register()

Connects input fields to React Hook Form.

```jsx
{...register("email")}
```

Registers field named:

```js
email
```

### handleSubmit()

```jsx
<form onSubmit={handleSubmit(onSubmit)}>
```

Behavior:

1. Validates fields.
2. If valid → calls onSubmit().
3. If invalid → fills errors object.

### errors Object

Contains validation errors.

Example:

```js
errors.email.message
```

Possible values:

```js
"Email is required"
"Invalid email address"
```

### isSubmitting

Automatically managed by React Hook Form.

```jsx
isSubmitting
```

During API request:

```js
true
```

After completion:

```js
false
```

Useful for loading buttons.

---

# Form Validation

## Required Validation

```jsx
required: "Email is required"
```

If field is empty:

```js
errors.email.message
```

becomes:

```js
"Email is required"
```

---

## Regex Pattern Validation

```jsx
pattern:{
 value:/regex/,
 message:"Invalid email"
}
```

Checks email format.

Examples:

❌ abc

❌ satish@

❌ satish@gmail

✅ satish@gmail.com

---

## Min Length Validation

```jsx
minLength:{
 value:8,
 message:"Password must be at least 8 characters"
}
```

Runs only after required validation passes.

---

# Signup Flow

## Form Submission Flow

```text
User fills form
        ↓
handleSubmit()
        ↓
Validation
        ↓
loginHandler()
        ↓
Appwrite signUp()
        ↓
getCurrentUser()
        ↓
Redux Dispatch
        ↓
navigate("/")
```

---

## Async/Await

```jsx
await AuthService.signUp(userInfo)
```

Pauses execution until API call completes.

Without await:

```js
session = Promise
```

With await:

```js
session = Actual Result
```

---

## Error Handling

```jsx
try{
 ...
}
catch(error){
 setError(error.message)
}
```

Used to catch API failures.

Examples:

```js
User already exists
Network error
Invalid credentials
```

---

# Redux Concepts

## useDispatch()

Used to send action to Redux store.

```jsx
const dispatch = useDispatch()
```

Dispatch action:

```jsx
dispatch(loginUser(userData))
```

---

## useSelector()

Reads data from Redux store.

```jsx
const authStatus =
 useSelector(
  state => state.auth.status
 )
```

Returns:

```js
true
```

or

```js
false
```

---

# React Router

## Link

Used for client-side navigation.

```jsx
<Link to="/login">
 Login
</Link>
```

No page refresh.

---

## useNavigate

Programmatic navigation.

```jsx
const navigate = useNavigate()
```

Navigate:

```jsx
navigate("/")
navigate("/login")
```

---

# Protected Route Component

## Purpose

Restricts access based on login status.

### Protected Pages

```jsx
<Protect Authenticate={true}>
 <Home />
</Protect>
```

Requires login.

---

### Public Pages

```jsx
<Protect Authenticate={false}>
 <Login />
</Protect>
```

Guests only.

---

## useEffect Authentication Check

```jsx
useEffect(()=>{
 ...
},[])
```

Runs after render.

Checks authentication status.

### Logic

#### Protected page

```jsx
Authenticate === true
```

If:

```jsx
!authStatus
```

Redirect:

```jsx
navigate("/login")
```

---

#### Guest page

```jsx
Authenticate === false
```

If:

```jsx
authStatus
```

Redirect:

```jsx
navigate("/")
```

---

## Loader State

```jsx
const [loading,setLoading]
```

Purpose:

Prevent rendering children before auth check completes.

Initial:

```js
loading = true
```

Shows:

```jsx
Loading...
```

After verification:

```js
loading = false
```

Shows:

```jsx
children
```

---

# Children Prop

Used to render wrapped components.

```jsx
<Protect>
  <Home />
</Protect>
```

Inside Protect:

```jsx
{children}
```

Children becomes:

```jsx
<Home />
```

---

# Important React Patterns Learned

## Conditional Rendering

```jsx
{error && <p>{error}</p>}
```

Render only if value exists.

---

## Conditional Validation Message

```jsx
{errors.email && (
  <p>{errors.email.message}</p>
)}
```

Prevent accessing undefined values.

---

## Reusable Components

```jsx
<Input />
<Select />
<Button />
```

Build once, use many times.

---

## Spread Operator

```jsx
{...props}
```

Pass multiple props at once.

Used heavily by:

- React Hook Form
- Custom Components
- HOCs

---

## Mental Model

```text
Component
    ↓
Receives Props
    ↓
Registers Inputs
    ↓
Validates Data
    ↓
Submits Form
    ↓
Calls API
    ↓
Updates Redux
    ↓
Navigates User
    ↓
Protected Routes
    ↓
Shows Authorized Pages
```