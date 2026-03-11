import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // Save user to local storage to "keep them logged in"
      localStorage.setItem('donorUser', JSON.stringify(res.data));
      
      alert("Welcome back!");
      navigate('/'); // Redirect to home
      window.location.reload(); // Refresh to update the Navbar
    } catch (err) {
      alert("Login failed. Please check your email and password.");
    }
  };

  return (
    <div style={{ padding: '60px 20px', maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h2 style={{ color: '#d9534f' }}>Login</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" 
          placeholder="Email" 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required 
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#d9534f', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          Login
        </button>
      </form>
      <p style={{ marginTop: '15px' }}>
        New here? <a href="/signup" style={{ color: '#d9534f' }}>Create an account</a>
      </p>
    </div>
  );
};

export default Login;