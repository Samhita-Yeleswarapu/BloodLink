import React, { useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [donors, setDonors] = useState([]);
  const [banks, setBanks] = useState([]);
  const [viewMode, setViewMode] = useState('donors'); // 'donors' or 'banks'

  const handleSearch = async () => {
    try {
      if (viewMode === 'donors') {
        const res = await axios.get(`http://localhost:5000/api/donors/search`, {
          params: { bloodGroup, city }
        });
        setDonors(res.data.data || res.data);
      } else {
        const res = await axios.get(`http://localhost:5000/api/donors/blood-banks`, {
          params: { city }
        });
        setBanks(res.data);
      }
    } catch (err) {
      alert("Error fetching results. Please check your connection.");
    }
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Every Drop Counts</h1>
        <p style={styles.heroSubtitle}>Find life-saving blood donors or nearest blood banks instantly.</p>
        
        <div style={styles.searchBar}>
          {viewMode === 'donors' && (
            <select 
              onChange={(e) => setBloodGroup(e.target.value)}
              style={styles.select}
            >
              <option value="">Blood Group</option>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          )}

          <input 
            type="text"
            placeholder="Enter City Name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={styles.input}
          />

          <button onClick={handleSearch} style={styles.searchBtn}>
            Find {viewMode === 'donors' ? 'Donors' : 'Banks'}
          </button>
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div style={styles.tabContainer}>
        <button 
          onClick={() => { setViewMode('donors'); setBanks([]); }} 
          style={viewMode === 'donors' ? styles.activeTab : styles.inactiveTab}
        >
          👥 Find Donors
        </button>
        <button 
          onClick={() => { setViewMode('banks'); setDonors([]); }} 
          style={viewMode === 'banks' ? styles.activeTab : styles.inactiveTab}
        >
          🏥 Blood Banks
        </button>
      </div>

      {/* Results Grid */}
      <div style={styles.resultsWrapper}>
        <div style={styles.grid}>
          {viewMode === 'donors' ? (
            // RENDER DONORS
            donors.length > 0 ? donors.map(donor => (
              <div key={donor._id} style={styles.card}>
                <div style={styles.cardTop}>
                  <div style={styles.bloodBadge}>
                    <span style={styles.bloodLetter}>{donor.bloodGroup}</span>
                  </div>
                  <span style={styles.availabilityTag}>Available</span>
                </div>
                <div style={styles.cardInfo}>
                  <h3 style={styles.titleText}>{donor.name}</h3>
                  <p style={styles.subText}>📍 {donor.city}</p>
                  <div style={styles.verified}>Verified Donor ✓</div>
                </div>
                <div style={styles.cardFooter}>
                  <a href={`tel:${donor.phone}`} style={styles.callBtn}>📞 Call</a>
                  <a href={`https://wa.me/${donor.phone}`} target="_blank" rel="noreferrer" style={styles.waBtn}>💬 WhatsApp</a>
                </div>
              </div>
            )) : <p style={styles.empty}>No donors found. Try a different city.</p>
          ) : (
            // RENDER BLOOD BANKS
            banks.length > 0 ? banks.map(bank => (
              <div key={bank._id} style={styles.card}>
                <div style={styles.cardTop}>
                  <div style={{...styles.bloodBadge, backgroundColor: '#EFF6FF', borderColor: '#DBEAFE'}}>
                    <span style={{fontSize: '1.2rem'}}>🏥</span>
                  </div>
                  {bank.is24x7 && <span style={{...styles.availabilityTag, backgroundColor: '#DBEAFE', color: '#1E40AF'}}>Open 24/7</span>}
                </div>
                <div style={styles.cardInfo}>
                  <h3 style={styles.titleText}>{bank.name}</h3>
                  <p style={styles.subText}>📍 {bank.address}</p>
                </div>
                <div style={styles.cardFooter}>
                  <a href={`tel:${bank.phone}`} style={styles.callBtn}>📞 Contact</a>
                  <a href={bank.locationUrl} target="_blank" rel="noreferrer" style={{...styles.waBtn, backgroundColor: '#3B82F6'}}>🗺️ Map</a>
                </div>
              </div>
            )) : <p style={styles.empty}>No blood banks found in this city.</p>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#F9FAFB', minHeight: '100vh', fontFamily: 'Arial, sans-serif' },
  hero: {
    background: 'linear-gradient(135deg, #E11D48 0%, #9F1239 100%)',
    padding: '80px 20px', textAlign: 'center', color: 'white'
  },
  heroTitle: { fontSize: '2.8rem', fontWeight: '800', margin: '0 0 10px 0' },
  heroSubtitle: { fontSize: '1.1rem', marginBottom: '30px', opacity: 0.9 },
  searchBar: {
    backgroundColor: 'white', padding: '10px', borderRadius: '100px',
    display: 'inline-flex', width: '90%', maxWidth: '700px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
  },
  select: { border: 'none', padding: '0 20px', outline: 'none', fontWeight: 'bold', background: 'transparent' },
  input: { border: 'none', padding: '10px 20px', flex: 1, outline: 'none', fontSize: '1rem' },
  searchBtn: { backgroundColor: '#1F2937', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '100px', fontWeight: 'bold', cursor: 'pointer' },
  
  tabContainer: { display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '-25px' },
  activeTab: { padding: '12px 25px', backgroundColor: '#1F2937', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.2)' },
  inactiveTab: { padding: '12px 25px', backgroundColor: 'white', color: '#4B5563', border: '1px solid #E5E7EB', borderRadius: '12px', fontWeight: '600', cursor: 'pointer' },
  
  resultsWrapper: { maxWidth: '1200px', margin: '0 auto', padding: '50px 20px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' },
  card: { backgroundColor: 'white', borderRadius: '20px', overflow: 'hidden', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' },
  cardTop: { padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  bloodBadge: { width: '50px', height: '50px', backgroundColor: '#FFE4E6', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #FECDD3' },
  bloodLetter: { color: '#E11D48', fontWeight: 'bold', fontSize: '1.2rem' },
  availabilityTag: { fontSize: '0.7rem', color: '#059669', backgroundColor: '#D1FAE5', padding: '4px 10px', borderRadius: '100px', fontWeight: 'bold' },
  cardInfo: { padding: '0 20px 20px' },
  titleText: { margin: '0 0 5px 0', fontSize: '1.1rem', color: '#111827' },
  subText: { margin: 0, fontSize: '0.9rem', color: '#6B7280' },
  verified: { marginTop: '10px', fontSize: '0.8rem', color: '#2563EB', fontWeight: 'bold' },
  cardFooter: { display: 'flex', gap: '8px', padding: '15px', backgroundColor: '#F9FAFB' },
  callBtn: { flex: 1, textAlign: 'center', textDecoration: 'none', padding: '10px', backgroundColor: '#1F2937', color: 'white', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 'bold' },
  waBtn: { flex: 1, textAlign: 'center', textDecoration: 'none', padding: '10px', backgroundColor: '#25D366', color: 'white', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 'bold' },
  empty: { gridColumn: '1/-1', textAlign: 'center', color: '#9CA3AF', padding: '40px' }
};

export default Home;