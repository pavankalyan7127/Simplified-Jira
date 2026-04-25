import React from "react";
import { NavLink } from "react-router-dom";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Left Section */}
        <div className="w-1/2 flex flex-col justify-center items-center bg-gray-50 p-10">
            <div className="flex flex-col items-center text-center">
            <div className="bg-blue-600 text-white font-bold text-2xl rounded-lg px-4 py-2 mb-4">
                SJ
            </div>
            <h1 className="text-2xl font-semibold text-gray-800">Simplified Jira</h1>
            <p className="text-gray-500 mt-2">
                Plan. Track. Finish — The simple way.
            </p>
            <img
                src="https://cdn-icons-png.flaticon.com/512/747/747376.png"
                alt="illustration"
                className="w-48 mt-10 mb-4 opacity-80"
            />
            <p className="text-sm text-gray-500">
                Start managing your projects with ease
            </p>
            </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 flex items-center justify-center p-10">
            <div className="w-full max-w-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Log In to Simplified Jira
            </h2>
            <p className="text-sm text-gray-500 mb-6">
                Enter your credentials to access your projects
            </p>

            <form className="space-y-5">
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Username
                </label>
                <input
                    type="text"
                    placeholder="Enter your username"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                </label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                <NavLink to={"/homepage"}>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
                        >
                        Log In
                    </button>
                </NavLink>
            </form>

            <div className="mt-3 text-right">
                <NavLink
                className="text-sm text-blue-600 hover:underline"
                >
                Forgot password?
                </NavLink>
            </div>

            <div className="mt-6 text-center text-sm text-gray-600">
                Don’t have an account?{" "}
                <NavLink to={"/signup"} className="text-blue-600 font-medium hover:underline">
                Sign Up
                </NavLink>
            </div>
            </div>
        </div>
        </div>
    </div>
  );
};

export default LoginPage;
