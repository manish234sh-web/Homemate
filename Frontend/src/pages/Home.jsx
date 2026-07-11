// Current Member: Frontend Member
// Current Folder: frontend/src/pages
// Current File: Home.jsx
// Purpose: Landing page outlining HomeMate's vision, core services, and role-based entry points (Student/Vendor/Admin).
// Dependencies: react, react-router-dom, framer-motion, react-icons

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaStore, FaUserShield, FaUtensils, FaTshirt, FaHome, FaBook } from 'react-icons/fa';

const Home = () => {
  // Animation variants for smooth UI loading
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center py-20 px-4 text-center overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer}
          className="z-10 max-w-4xl mx-auto"
        >
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">HomeMate</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed">
            <strong>One-Stop Student Services & Marketplace.</strong> <br />
            Stop juggling multiple apps. Access food, laundry, housing, books, and lab equipment through trusted local vendors—all in one place.
          </motion.p>

          {/* Entry Points / Call To Actions */}
          <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto">
            
            {/* Student Card */}
            <div className="flex flex-col items-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow border border-gray-100 dark:border-gray-700">
              <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 mb-4">
                <FaUserGraduate size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Students</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-grow">
                Search services, buy/rent equipment, and manage your daily campus needs.
              </p>
              <div className="flex w-full gap-2">
                <Link to="/login" className="w-1/2 py-2 text-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="w-1/2 py-2 text-center bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg font-medium transition-colors">
                  Sign Up
                </Link>
              </div>
            </div>

            {/* Vendor Card */}
            <div className="flex flex-col items-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow border border-gray-100 dark:border-gray-700">
              <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400 mb-4">
                <FaStore size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Vendors / Partners</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-grow">
                List your products, manage services, and connect directly with the student base.
              </p>
              <div className="flex w-full gap-2">
                <Link to="/vendor/login" className="w-1/2 py-2 text-center bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
                  Login
                </Link>
                <Link to="/vendor/apply" className="w-1/2 py-2 text-center bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg font-medium transition-colors">
                  Apply
                </Link>
              </div>
            </div>

            {/* Admin Card */}
            <div className="flex flex-col items-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow border border-gray-100 dark:border-gray-700">
              <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600 dark:text-red-400 mb-4">
                <FaUserShield size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Administration</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-grow">
                Platform management, vendor approvals, and system analytics.
              </p>
              <Link to="/admin/login" className="w-full py-2 text-center bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors">
                Admin Secure Login
              </Link>
            </div>

          </motion.div>
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Everything You Need, One Click Away</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-gray-600 dark:text-gray-300">
              <FaUtensils size={40} className="mb-4 text-orange-500" />
              <span className="font-semibold">Food & Tiffins</span>
            </div>
            <div className="flex flex-col items-center text-gray-600 dark:text-gray-300">
              <FaTshirt size={40} className="mb-4 text-teal-500" />
              <span className="font-semibold">Laundry Services</span>
            </div>
            <div className="flex flex-col items-center text-gray-600 dark:text-gray-300">
              <FaHome size={40} className="mb-4 text-indigo-500" />
              <span className="font-semibold">PG & Hostels</span>
            </div>
            <div className="flex flex-col items-center text-gray-600 dark:text-gray-300">
              <FaBook size={40} className="mb-4 text-pink-500" />
              <span className="font-semibold">Academic Marketplace</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;