import { useState } from "react"
import {Input , Button} from "./index"
import AuthService from "../appwrite/auth/auth"
import { login as loginUser } from "../store/authSlice"
import { useDispatch } from "react-redux"
import {useForm} from "react-hook-form"
import { Link , useNavigate } from "react-router-dom"

function Signup(){
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [error,setError] = useState("")
    const {register,handleSubmit,formState: { errors , isSubmitting },} = useForm()

    const loginHandler = async (userInfo)=>{
        setError("")
        try {
            let session = await AuthService.signUp(userInfo)
            if(session){
                let userData = await AuthService.getCurrentUser()
                dispatch(loginUser(userData))
                navigate('/')
            }
        } catch (error) {
            setError(error.message)
        }
    }
return (
  <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
      <h1 className="text-3xl font-bold text-center text-slate-800">
        Create Account
      </h1>

      <p className="mt-2 text-center text-slate-500">
        Join and start publishing your blogs
      </p>

      <div className="mt-4 text-center">
        <Link
          to="/login"
          className="text-blue-600 font-medium hover:text-blue-700"
        >
          Already Registered? Login
        </Link>
      </div>

      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 text-red-600 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit(loginHandler)}
        className="mt-6 space-y-5"
      >
        <div>
          <Input
            label="Name"
            placeholder="Enter your name"
            {...register("name", {
              required: "Name is Required",
            })}
          />

          {errors.name && (
            <p className="mt-1 text-sm text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <Input
            label="Email"
            type="email"
            placeholder="Enter Your Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value:
                  /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Please enter a valid email",
              },
            })}
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <Input
            label="Password"
            type="password"
            placeholder="Enter Your Password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message:
                  "Password must be at least 8 characters",
              },
            })}
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 text-white font-medium transition hover:bg-blue-700"
        >
          {isSubmitting
            ? "Creating Account..."
            : "Sign Up"}
        </Button>
      </form>
    </div>
  </div>
);
}

export default Signup