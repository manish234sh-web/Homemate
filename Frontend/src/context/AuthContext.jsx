// Current Member: Frontend Member
// Current Folder: src/context
// Current File: AuthContext.jsx
// Purpose: Manage global user session, JWT storage, and authentication state across the application.
// Dependencies: react, axios

import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check localStorage for an existing session when the app first loads
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      
      // Automatically attach the JWT to all future axios requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  // Function to call after a successful login or signup
  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    
    // Save to browser storage so the user stays logged in after a page refresh
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Attach token to axios headers
    axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
  };

  // Function to call when the user clicks "Logout"
  const logout = () => {
    setUser(null);
    setToken(null);
    
    // Clear browser storage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Remove token from axios headers
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};