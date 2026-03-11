import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: 'A+',
    phone: '',
    city: '',
    latitude: 0,
    longitude: 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // We map the lat/lng into the 'location' format our MongoDB expects
      const payload = {
        ...formData,
        location: { type: 'Point', coordinates: [formData.longitude, formData.latitude] }
      };

      const res = await axios.post('http://localhost:5000/api/donors/register', payload);
      alert('Registration Successful!');
    } catch (err) {
      alert('Error registering donor');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Register as a Donor</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" onChange={(e) => setFormData({...formData, name: e.target.value})} required /><br/>
        <select onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}>
          {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
        </select><br/>
        <input type="text" placeholder="Phone Number" onChange={(e) => setFormData({...formData, phone: e.target.value})} required /><br/>
        <input type="text" placeholder="City" onChange={(e) => setFormData({...formData, city: e.target.value})} required /><br/>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Register;