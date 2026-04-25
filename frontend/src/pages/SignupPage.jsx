import React from "react";

const SignupPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Left Section */}
        <div className="w-1/2 flex flex-col justify-center items-center bg-gradient-to-b from-blue-50 to-white p-10">
            <div className="flex flex-col items-center text-center">
            <div className="bg-blue-600 text-white font-bold text-2xl rounded-lg px-4 py-2 mb-4">
                SJ
            </div>
            <h1 className="text-2xl font-semibold text-gray-800">Simplified Jira</h1>
            <p className="text-gray-500 mt-2">
                Plan. Track. Finish — The simple way.
            </p>
            <p className="text-sm text-gray-500 mt-8">
                Start managing your projects with ease
            </p>

            <div className="mt-10 bg-white/70 shadow-md backdrop-blur-md p-6 rounded-xl">
                <p className="text-gray-600 text-sm">
                Organize your workflow effortlessly
                </p>
            </div>
            </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 flex items-center justify-center p-10">
            <div className="w-full max-w-sm bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Create an Account
            </h2>
            <p className="text-sm text-gray-500 mb-6">
                Start managing your projects with Simplified Jira
            </p>

            <form className="space-y-5">
                {/* Full Name */}
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                </label>
                <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                {/* Username */}
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Username
                </label>
                <input
                    type="text"
                    placeholder="Choose a unique username"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-400 mt-1">Must be unique</p>
                </div>

                {/* Work / Organization */}
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Work / Organization
                </label>
                <input
                    type="text"
                    placeholder="Your company or team name"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                {/* Email */}
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address <span className="text-gray-400 text-xs">(optional)</span>
                </label>
                <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                {/* Password */}
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                </label>
                <input
                    type="password"
                    placeholder="Create a secure password"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                {/* Confirm Password */}
                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm Password
                </label>
                <input
                    type="password"
                    placeholder="Re-enter your password"
                    className="w-full px-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                </div>

                {/* Submit Button */}
                <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
                >
                Create Account
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-600">
                Already have an account?{" "}
                <a href="#" className="text-blue-600 font-medium hover:underline">
                Log In
                </a>
            </div>
            </div>
        </div>
        </div>
    </div>
  );
};

export default SignupPage;
