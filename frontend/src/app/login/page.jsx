'use client';
import axios from 'axios';
import { useFormik } from 'formik';
import Link from 'next/link';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import * as Yup from 'yup';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().required('Password is required')
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const loginForm = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    onSubmit: (values) => {
      axios.post("http://localhost:5000/user/authenticate", values)
        .then((res) => {
          toast.success("Login successful");
          localStorage.setItem('token', res.data.token);
        })
        .catch((err) => {
          console.log(err);
          toast.error("Invalid email or password");
        });
    },
    validationSchema: LoginSchema
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex justify-center items-center py-12 px-4 relative overflow-hidden">

      {/* Floating circles */}
      <div className="absolute -top-20 -left-20 w-32 h-32 bg-pink-200 rounded-full opacity-30 animate-pulse-slow"></div>
      <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-purple-200 rounded-full opacity-30 animate-pulse-slow"></div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-pink-100 animate-fade-in-up">
        <div className="text-center mb-6 animate-fade-in-up animate-delay-200">
          <h1 className="text-3xl font-extrabold text-pink-600">Login ✨</h1>
          <p className="mt-2 text-sm text-gray-600">
            Don't have an account?{' '}
            <Link
              href="/signup"
              className="text-purple-600 font-medium hover:underline"
            >
              Sign up here
            </Link>
          </p>
        </div>

        <form onSubmit={loginForm.handleSubmit} className="space-y-5">
          {/* Email */}
          <div className="animate-fade-in-up animate-delay-400">
            <label htmlFor="email" className="block text-sm mb-2 text-gray-700">Email address</label>
            <input
              type="email"
              id="email"
              onChange={loginForm.handleChange}
              value={loginForm.values.email}
              className="w-full p-3 border border-pink-200 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
            {loginForm.touched.email && loginForm.errors.email && (
              <p className="text-xs text-red-600 mt-1">{loginForm.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="animate-fade-in-up animate-delay-600">
            <label htmlFor="password" className="block text-sm mb-2 text-gray-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                onChange={loginForm.handleChange}
                value={loginForm.values.password}
                className="w-full p-3 border border-pink-200 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-300 focus:outline-none"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-3 flex items-center text-gray-500 text-sm"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {loginForm.touched.password && loginForm.errors.password && (
              <p className="text-xs text-red-600 mt-1">{loginForm.errors.password}</p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center animate-fade-in-up animate-delay-800">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="shrink-0 mt-0.5 border-gray-200 rounded-sm text-purple-600 focus:ring-purple-500"
            />
            <label htmlFor="remember-me" className="ml-3 text-sm text-gray-700">
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-2xl bg-pink-500 text-white font-semibold hover:bg-pink-600 shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-delay-1000"
          >
            Login
          </button>

          {/* Divider */}
          <div className="flex items-center my-4 animate-fade-in-up animate-delay-1200">
            <hr className="flex-1 border-pink-200" />
            <span className="mx-2 text-gray-400 text-sm">OR</span>
            <hr className="flex-1 border-pink-200" />
          </div>

          {/* Signup Link */}
          <p className="text-center text-sm text-gray-600 animate-fade-in-up animate-delay-1400">
            New here?{' '}
            <Link href="/signup" className="text-purple-600 font-medium hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-delay-200 { animation-delay: 0.2s; }
        .animate-delay-400 { animation-delay: 0.4s; }
        .animate-delay-600 { animation-delay: 0.6s; }
        .animate-delay-800 { animation-delay: 0.8s; }
        .animate-delay-1000 { animation-delay: 1s; }
        .animate-delay-1200 { animation-delay: 1.2s; }
        .animate-delay-1400 { animation-delay: 1.4s; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-pulse-slow { animation: pulse-slow 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default Login;


