import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyProfile = () => {
  const [myDetails, setMyDetails] = useState(null);
  const user = JSON.parse(localStorage.getItem('donorUser'));

  useEffect(() => {
    const fetchMyRecord = async () => {
      try {
        // Search for donors where userId matches current logged-in user
        const res = await axios.get(`http://localhost:5000/api/donors/search?userId=${user.id}`);
        const data = res.data.data || res.data;
        // Assume one user has one donor profile
        if (data.length > 0) setMyDetails(data[0]);
      } catch (err) {
        console.error("Error fetching profile");
      }
    };
    if (user) fetchMyRecord();
  }, [user]);

  if (!myDetails) return <div style={{padding: '20px'}}>You haven't registered as a donor yet!</div>;

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ borderBottom: '2px solid #d32f2f', paddingBottom: '10px' }}>My Donor Profile</h2>
      <div style={{ background: '#fff9f9', padding: '20px', borderRadius: '10px', marginTop: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <p><strong>Name:</strong> {myDetails.name}</p>
        <p><strong>Blood Group:</strong> <span style={{color: '#d32f2f'}}>{myDetails.bloodGroup}</span></p>
        <p><strong>City:</strong> {myDetails.city}</p>
        <p><strong>Phone:</strong> {myDetails.phone}</p>
        
        <div style={{ marginTop: '20px' }}>
          <button style={{ padding: '8px 15px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Edit My Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;