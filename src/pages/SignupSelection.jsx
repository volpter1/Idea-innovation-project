import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Zap, Building } from 'lucide-react';

const SignupSelection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Join IdeaInovo
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Choose your category to create an account
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            to="/signup/individual"
            className="group bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-6 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors">
              <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Individual</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Perfect for researchers, scientists, and individual innovators
            </p>
            <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
              <li>• Submit personal research ideas</li>
              <li>• Access innovation resources</li>
              <li>• Connect with DRDO experts</li>
            </ul>
          </Link>

          <Link
            to="/signup/startup"
            className="group bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mb-6 group-hover:bg-green-200 dark:group-hover:bg-green-800 transition-colors">
              <Zap className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Startup</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Ideal for early-stage companies and tech startups
            </p>
            <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
              <li>• Pitch innovative solutions</li>
              <li>• Access funding opportunities</li>
              <li>• Collaborate with defense sector</li>
            </ul>
          </Link>

          <Link
            to="/signup/msme"
            className="group bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full mb-6 group-hover:bg-purple-200 dark:group-hover:bg-purple-800 transition-colors">
              <Building className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">MSME</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Designed for Micro, Small & Medium Enterprises
            </p>
            <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
              <li>• Present scalable solutions</li>
              <li>• Access enterprise programs</li>
              <li>• Partner with DRDO labs</li>
            </ul>
          </Link>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <Link to="/login-selection" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupSelection;