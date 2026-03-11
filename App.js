import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';

// Page Imports
import Home from './pages/Home';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import Signup from './pages/Signup';
import Login from './pages/Login';
import MyProfile from './pages/MyProfile'; // Ensure this file exists!

function App() {
  // Helper to check if user is logged in safely
  const getAuth = () => {
    const user = localStorage.getItem('donorUser');
    return user ? JSON.parse(user) : null;
  };

  return (
    <Router>
      <div className="App">
        <Navbar /> 
        <Routes>
          {/* 1. Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          
          {/* 2. Protected Routes (Redirect to login if not signed in) */}
          <Route 
            path="/register" 
            element={getAuth() ? <Register /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/profile" 
            element={getAuth() ? <MyProfile /> : <Navigate to="/login" />} 
          />

          {/* 3. Admin Route */}
          <Route path="/admin" element={<AdminDashboard />} />

          {/* 4. THE FIX: Catch-all Route 
              If the URL is wrong or empty, it forces the app to show the Home page. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;