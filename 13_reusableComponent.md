# Reusable Components - Quick Revision Notes 🚀

## What is a Reusable Component?
A component designed once and used multiple times with different data using props.

Example:
```jsx
<Button bgColor="bg-red-500">Delete</Button>
<Button bgColor="bg-green-500">Save</Button>
```

---

## 1. Props Destructuring
```jsx
function Button({ children, type = "button", bgColor = "bg-blue-600" })
```
- Extract props directly.
- Avoid writing `props.children`, `props.type`, etc.

---

## 2. Default Values
```jsx
type = "button"
bgColor = "bg-blue-600"
```
- Used when parent does not pass a value.

---

## 3. children Prop
```jsx
<Button>Login</Button>
```
Inside component:
```jsx
{children}
```
- Renders embedded content.

---

## 4. Rest Operator
```jsx
...props
```
- Collects remaining props.

Example:
```jsx
<Button disabled onClick={save} />
```

Applied as:
```jsx
<button {...props}>
```

---

## 5. Dynamic Classes
```jsx
className={`${bgColor} ${textColor} ${className}`}
```
- Parent controls styling.

---

## 6. useId()
```jsx
const id = useId();
```
- Creates unique IDs.
- Links label and input.

```jsx
<label htmlFor={id}>
<input id={id}>
```

---

## 7. Container Component
```jsx
function Container({ children })
```
Purpose:
- Common page width.
- Common horizontal padding.
- Layout consistency.

Example:
```jsx
<Container>
  <Header />
</Container>
```

---

## 8. Conditional Rendering
```jsx
{isActive && <LogOutBtn />}
```
Meaning:
- If `isActive` is true → render component.
- Otherwise render nothing.

---

## 9. Rendering Lists
```jsx
navContent.map((item) => (...))
```
Used when UI comes from an array.

Always use:
```jsx
key={item.slug}
```

---

## 10. useSelector()
```jsx
const authStatus = useSelector(
  (state) => state.auth.status
)
```
- Reads data from Redux store.
- Re-renders when store changes.

---

## 11. useDispatch()
```jsx
const dispatch = useDispatch();
```

Used for:
```jsx
dispatch(logout())
```

- Sends actions to Redux.

---

## 12. Link vs useNavigate
### Link
```jsx
<Link to="/login">Login</Link>
```
Use when the user clicks a navigation link.

### useNavigate
```jsx
navigate('/login')
```
Use when JavaScript decides where to go.

Examples:
- Login success
- Logout success
- Form submit redirect

### Memory Trick
**Link = User Clicks**

**navigate = Code Clicks**

---

## 13. Reusable Component Checklist
✅ Accept props
✅ Use default values
✅ Accept className
✅ Accept children
✅ Spread extra props with `...props`
✅ Keep logic generic
✅ Use everywhere

---

## Formula
```text
Reusable Component
=
Props
+ Children
+ Default Values
+ Dynamic Styling
+ Generic Logic
```
