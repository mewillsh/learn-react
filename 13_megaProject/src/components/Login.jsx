import { useState } from "react";
import { Button, Input } from "./index";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import AuthService from "../appwrite/auth/auth";
import { Link, useNavigate } from "react-router-dom";
import { login as LoginState } from "../store/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const LoginFunction = async (userData) => {
    setError("");

    try {
      const session = await AuthService.login(userData);

      if (session) {
        const currUser = await AuthService.getCurrentUser();

        if (currUser) {
          dispatch(LoginState(currUser));
        }

        navigate("/");
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-slate-800">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Login to continue
        </p>

        <div className="mt-4 text-center">
          <span className="text-gray-600">
            New here?
          </span>{" "}
          <Link
            to="/signup"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Sign Up
          </Link>
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-red-100 border border-red-300 p-3 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit(LoginFunction)}
          className="mt-6 space-y-4"
        >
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
            className="w-full rounded-lg bg-blue-600 py-3 text-white font-medium hover:bg-blue-700 transition"
          >
            {isSubmitting ? "Logging In..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Login;