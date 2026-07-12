// Current Member: Frontend Member
// Current Folder: frontend/src/pages
// Current File: VendorAdminLogin.jsx
// Purpose: Reusable login form for Vendors and Admins.
// Dependencies: react, react-hook-form, react-icons

import React from 'react';
import { useForm } from 'react-hook-form';
import { FaEnvelope, FaLock, FaUserShield } from 'react-icons/fa';

const VendorAdminLogin = ({ title, role }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(`${role} login attempt:`, data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
        <div className="text-center mb-8">
          <FaUserShield className="text-4xl text-blue-600 mx-auto mb-2" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaEnvelope /></div>
              <input {...register("email")} className="w-full pl-10 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white" placeholder="admin@homemate.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaLock /></div>
              <input type="password" {...register("password")} className="w-full pl-10 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white" placeholder="••••••••" />
            </div>
          </div>
          <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition">
            Secure Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default VendorAdminLogin;