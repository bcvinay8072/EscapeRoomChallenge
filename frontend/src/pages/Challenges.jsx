import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { CheckCircle } from 'lucide-react';

const Challenges = () => {
  const [bookings, setBookings] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  
  const [completionData, setCompletionData] = useState({
    completion_time: '',
    status: 'SUCCESS'
  });

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings');
      // Only show BOOKED bookings for completion
      setBookings(res.data.filter(b => b.status === 'BOOKED'));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const openCompletionModal = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const handleComplete = async (e) => {
    e.preventDefault();
    if (!selectedBooking) return;
    
    try {
      await api.post('/challenges/complete', {
        booking_id: selectedBooking.id,
        completion_time: parseInt(completionData.completion_time),
        status: completionData.status
      });
      setIsModalOpen(false);
      setCompletionData({ completion_time: '', status: 'SUCCESS' });
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.error || 'Error completing challenge');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Active Challenges</h1>
        <p className="page-subtitle">Mark active bookings as completed</p>
      </div>

      <div className="grid-cards">
        {bookings.map(booking => (
          <div key={booking.id} className="glass-card">
            <h3 style={{ marginBottom: '8px' }}>{booking.team_name}</h3>
            <p style={{ color: 'var(--primary)', fontWeight: '500', marginBottom: '16px' }}>{booking.room_name}</p>
            
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
              <div>Start: {new Date(booking.start_time).toLocaleString()}</div>
              <div>End: {new Date(booking.end_time).toLocaleTimeString()}</div>
            </div>
            
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => openCompletionModal(booking)}>
              <CheckCircle size={20} /> Mark Complete
            </button>
          </div>
        ))}
        {bookings.length === 0 && (
          <div className="glass-card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
            <p style={{ color: 'var(--text-muted)' }}>No active bookings to complete.</p>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Complete Challenge">
        {selectedBooking && (
          <form onSubmit={handleComplete}>
            <div style={{ marginBottom: '20px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)' }}>
              <strong>Team:</strong> {selectedBooking.team_name} <br/>
              <strong>Room:</strong> {selectedBooking.room_name}
            </div>

            <div className="form-group">
              <label className="form-label">Outcome</label>
              <select className="form-select" value={completionData.status} onChange={e => setCompletionData({...completionData, status: e.target.value})}>
                <option value="SUCCESS">Success (Escaped)</option>
                <option value="FAILURE">Failure (Ran out of time)</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Completion Time (Minutes)</label>
              <input 
                type="number" 
                className="form-input" 
                value={completionData.completion_time} 
                onChange={e => setCompletionData({...completionData, completion_time: e.target.value})} 
                required
                min="1"
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Result</button>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default Challenges;
