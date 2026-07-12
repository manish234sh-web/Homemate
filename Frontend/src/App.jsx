// Current Member: Frontend Member
// Current Folder: frontend/src
// Current File: App.jsx
// Purpose: Define routes for the entire application, adding the Cart route.
// Dependencies: react-router-dom

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import VendorApply from './pages/VendorApply';
import Marketplace from './pages/Marketplace';
import Cart from './pages/Cart'; // 1. Added import
import Navbar from './components/Navbar';
import VendorAdminLogin from './pages/VendorAdminLogin';
import VendorDashboard from './pages/VendorDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Main Landing Page */}
        <Route path="/" element={<Home />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Marketplace and Cart Routes */}
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/cart" element={<Cart />} /> {/* 2. Added route */}
        
        {/* Vendor Routes */}
        <Route path="/vendor/apply" element={<VendorApply />} />
        <Route path="/vendor-dashboard" element={<VendorDashboard />} />
        
        {/* Placeholder Routes */}
        <Route path="/vendor/login" element={<VendorAdminLogin title="Vendor Portal" role="Vendor" />} />
<Route path="/admin/login" element={<VendorAdminLogin title="Admin Dashboard" role="Admin" />} />
<Route path="/admin-dashboard" element={<AdminDashboard />} />
{/* Add this inside your <Routes> to handle the Services link */}
<Route path="/services" element={<div className="p-8 text-center text-2xl font-bold dark:text-white mt-10">Services Page Coming Soon...</div>} />
      </Routes>
    </Router>
  );
}

export default App;