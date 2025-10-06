'use client';
import axios from 'axios';
import { useFormik } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import toast from 'react-hot-toast';
import * as Yup from 'yup';

const SignupSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Too Short!')
    .max(50, 'Too Long!')
    .required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string()
    .required('Password is required')
    .matches(/[a-z]/, 'Lowercase letter required')
    .matches(/[A-Z]/, 'Uppercase letter required')
    .matches(/[0-9]/, 'Number required')
    .matches(/\W/, 'Special character required')
    .min(6, 'At least 6 characters required'),
  confirmPassword: Yup.string()
    .required('Confirm password is required')
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
});

const Signup = () => {
  const router = useRouter();

  const signupForm = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    },
    onSubmit: (values) => {
      axios.post("http://localhost:5000/user/add", values)
        .then(() => {
          toast.success("User registered successfully");
          router.push('/login');
        })
        .catch((err) => {
          console.log(err);
          toast.error('Something went wrong');
        });
    },
    validationSchema: SignupSchema
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex justify-center items-center py-12 px-4 relative overflow-hidden">

      {/* Floating circles */}
      <div className="absolute -top-20 -left-20 w-32 h-32 bg-pink-200 rounded-full opacity-30 animate-pulse-slow"></div>
      <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-purple-200 rounded-full opacity-30 animate-pulse-slow"></div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-pink-100 animate-fade-in-up">
        <div className="text-center mb-6 animate-fade-in-up animate-delay-200">
          <h1 className="text-3xl font-extrabold text-pink-600">Sign up 🎉</h1>
          <p className="mt-2 text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="text-purple-600 font-medium hover:underline">
              Sign in here
            </Link>
          </p>
        </div>

        <form onSubmit={signupForm.handleSubmit} className="space-y-5">
          {/* Name */}
          <div className="animate-fade-in-up animate-delay-400">
            <label htmlFor="name" className="block text-sm mb-2 text-gray-700">Full Name</label>
            <input
              type="text"
              id="name"
              onChange={signupForm.handleChange}
              value={signupForm.values.name}
              className="w-full p-3 border border-pink-200 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
            {signupForm.touched.name && signupForm.errors.name && (
              <p className="text-xs text-red-600 mt-1">{signupForm.errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="animate-fade-in-up animate-delay-600">
            <label htmlFor="email" className="block text-sm mb-2 text-gray-700">Email address</label>
            <input
              type="email"
              id="email"
              onChange={signupForm.handleChange}
              value={signupForm.values.email}
              className="w-full p-3 border border-pink-200 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
            {signupForm.touched.email && signupForm.errors.email && (
              <p className="text-xs text-red-600 mt-1">{signupForm.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="animate-fade-in-up animate-delay-800">
            <label htmlFor="password" className="block text-sm mb-2 text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              onChange={signupForm.handleChange}
              value={signupForm.values.password}
              className="w-full p-3 border border-pink-200 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
            {signupForm.touched.password && signupForm.errors.password && (
              <p className="text-xs text-red-600 mt-1">{signupForm.errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="animate-fade-in-up animate-delay-1000">
            <label htmlFor="confirmPassword" className="block text-sm mb-2 text-gray-700">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              onChange={signupForm.handleChange}
              value={signupForm.values.confirmPassword}
              className="w-full p-3 border border-pink-200 rounded-xl shadow-sm focus:ring-2 focus:ring-pink-300 focus:outline-none"
            />
            {signupForm.touched.confirmPassword && signupForm.errors.confirmPassword && (
              <p className="text-xs text-red-600 mt-1">{signupForm.errors.confirmPassword}</p>
            )}
          </div>

          {/* Terms & Conditions */}
          <div className="flex items-center animate-fade-in-up animate-delay-1200">
            <input id="terms" type="checkbox" className="shrink-0 mt-0.5 border-gray-200 rounded-sm text-purple-600 focus:ring-purple-500" />
            <label htmlFor="terms" className="ml-3 text-sm text-gray-700">
              I accept the{' '}
              <a href="#" className="text-purple-600 hover:underline font-medium">Terms and Conditions</a>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-2xl bg-pink-500 text-white font-semibold hover:bg-pink-600 shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in-up animate-delay-1400"
          >
            Sign up
          </button>

          {/* Divider */}
          <div className="flex items-center my-4 animate-fade-in-up animate-delay-1600">
            <hr className="flex-1 border-pink-200" />
            <span className="mx-2 text-gray-400 text-sm">OR</span>
            <hr className="flex-1 border-pink-200" />
          </div>

          {/* Social Login Placeholder */}
          <button
            type="button"
            className="w-full py-3 px-4 rounded-2xl border border-pink-200 bg-white text-gray-800 hover:bg-gray-50 shadow-sm transition-all duration-300 flex items-center justify-center gap-2 animate-fade-in-up animate-delay-1800"
          >
            {/* You can insert Google icon here */}
            Sign up with Google
          </button>
        </form>
      </div>

      {/* Animations */}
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
        .animate-delay-1600 { animation-delay: 1.6s; }
        .animate-delay-1800 { animation-delay: 1.8s; }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-pulse-slow { animation: pulse-slow 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default Signup;

