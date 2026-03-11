import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [donors, setDonors] = useState([]);
  const [stats, setStats] = useState({ total: 0, counts: [] });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const donorRes = await axios.get('http://localhost:5000/api/donors/search');
    const statsRes = await axios.get('http://localhost:5000/api/donors/stats');
    setDonors(donorRes.data.data || donorRes.data);
    setStats(statsRes.data);
  };

  const deleteDonor = async (id) => {
    if (window.confirm("Permanent Delete?")) {
      await axios.delete(`http://localhost:5000/api/donors/${id}`);
      fetchData();
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
      <h1>Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <div style={{ padding: '20px', background: '#d9534f', color: 'white', borderRadius: '10px', flex: 1 }}>
          <h3>Total Donors</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{stats.total}</p>
        </div>
        <div style={{ padding: '20px', background: '#5cb85c', color: 'white', borderRadius: '10px', flex: 2 }}>
          <h3>Blood Group Split</h3>
          <div style={{ display: 'flex', gap: '15px' }}>
            {stats.counts.map(c => (
              <span key={c._id}><strong>{c._id}:</strong> {c.count}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Donor Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: '#eee' }}>
            <th style={{ padding: '10px' }}>Name</th>
            <th>Blood Group</th>
            <th>City</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {donors.map(d => (
            <tr key={d._id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{d.name}</td>
              <td>{d.bloodGroup}</td>
              <td>{d.city}</td>
              <td>{d.phone}</td>
              <td>
                <button onClick={() => deleteDonor(d._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;