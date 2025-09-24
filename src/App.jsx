import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Fetch user credits on load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('https://alianbackend-production.up.railway.app/api/user');
        const data = await res.json();
        setCredits(data.alian_credits || 0);
      } catch (err) {
        console.error('Failed to load user:', err);
        setMessage('⚠️ Server offline. Try again later.');
      }
    };
    fetchUser();
  }, []);

  const mine = async () => {
    if (loading) return;
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('https://alianbackend-production.up.railway.app/api/miner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (data.success) {
        setCredits(prev => prev + data.credits);
        setMessage(`⛏️ Mine Complete! +${data.credits} ALiaN Credits`);
      } else {
        setMessage('❌ Mine failed. Try again.');
      }
    } catch (err) {
      console.error('Mine error:', err);
      setMessage('🌐 Network error. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mining-app">
      <div className="miner-box">
        <h1>🪓 The Miner</h1>
        <p>ALiaN Credits: <strong>{credits}</strong></p>
        <button onClick={mine} disabled={loading}>
          {loading ? 'Mining...' : 'CLICK TO MINE'}
        </button>
        {message && <div className="message">{message}</div>}
      </div>
    </div>
  );
}

export default App;