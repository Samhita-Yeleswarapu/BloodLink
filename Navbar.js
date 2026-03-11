import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  
  // Retrieve the user from localStorage
  const user = JSON.parse(localStorage.getItem('donorUser')) || null;

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('donorUser'); // Clear the session
      navigate('/login'); // Redirect to login page
      window.location.reload(); // Refresh to update the Navbar state
    }
  };

  return (
    <nav style={{ padding: '1rem', background: '#d32f2f', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Arial, sans-serif' }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>🩸 BloodLink</h1>
        <div style={{ marginTop: '5px' }}>
          <Link to="/" style={linkStyle}>Home / Search</Link>
          
          {/* USER-ONLY LINKS */}
          {user && (
            <>
              <Link to="/register" style={linkStyle}>Become a Donor</Link>
              <Link to="/profile" style={linkStyle}>My Profile</Link>
            </>
          )}

          {/* ADMIN LINK */}
          <Link to="/admin" style={linkStyle}>Admin</Link>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {user ? (
          <>
            <span style={{ fontWeight: 'bold' }}>Hi, {user.name.split(' ')[0]}</span>
            <button 
              onClick={handleLogout} 
              style={{ 
                background: 'white', 
                color: '#d32f2f', 
                border: 'none', 
                padding: '5px 10px', 
                borderRadius: '4px', 
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/signup" style={{ ...linkStyle, border: '1px solid white', padding: '5px 10px', borderRadius: '4px', marginRight: 0 }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

// Simple reusable style for links
const linkStyle = { 
  color: 'white', 
  marginRight: '15px', 
  textDecoration: 'none',
  fontSize: '0.9rem'
};

export default Navbar;