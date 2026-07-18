import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { CalendarPlus, Trash2 } from 'lucide-react';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [teams, setTeams] = useState([]);
  const [rooms, setRooms] = useState([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBooking, setNewBooking] = useState({
    team_id: '',
    room_id: '',
    start_time: '',
  });

  const fetchData = async () => {
    try {
      const [bookingsRes, teamsRes, roomsRes] = await Promise.all([
        api.get('/bookings'),
        api.get('/teams'),
        api.get('/rooms')
      ]);
      setBookings(bookingsRes.data);
      setTeams(teamsRes.data);
      setRooms(roomsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleBookSlot = async (e) => {
    e.preventDefault();
    try {
      const room = rooms.find(r => r.id === parseInt(newBooking.room_id));
      if (!room) return;

      const startTime = new Date(newBooking.start_time);
      const endTime = new Date(startTime.getTime() + room.duration * 60000);

      await api.post('/bookings', {
        team_id: newBooking.team_id,
        room_id: newBooking.room_id,
        start_time: startTime.toISOString(),
        end_time: endTime.toISOString()
      });
      
      setIsModalOpen(false);
      setNewBooking({ team_id: '', room_id: '', start_time: '' });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.error || 'Error creating booking');
    }
  };

  const handleCancelBooking = async (id) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await api.delete(`/bookings/${id}`);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.error || 'Error cancelling booking');
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-subtitle">Manage room reservations</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <CalendarPlus size={20} /> Book Slot
        </button>
      </div>

      <div className="table-container glass">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Team</th>
              <th>Room</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking.id}>
                <td>#{booking.id}</td>
                <td style={{ fontWeight: 500 }}>{booking.team_name}</td>
                <td>{booking.room_name}</td>
                <td>
                  {new Date(booking.start_time).toLocaleString()} 
                  <br/>
                  <small style={{ color: 'var(--text-muted)' }}>
                    to {new Date(booking.end_time).toLocaleTimeString()}
                  </small>
                </td>
                <td>
                  <span className={`badge ${
                    booking.status === 'COMPLETED' ? 'badge-success' : 
                    booking.status === 'CANCELLED' ? 'badge-error' : 'badge-info'
                  }`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  {booking.status === 'BOOKED' && (
                    <button className="btn btn-danger" style={{ padding: '6px 12px' }} onClick={() => handleCancelBooking(booking.id)}>
                      <Trash2 size={16} /> Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No bookings found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Book Slot">
        <form onSubmit={handleBookSlot}>
          <div className="form-group">
            <label className="form-label">Team</label>
            <select className="form-select" value={newBooking.team_id} onChange={e => setNewBooking({...newBooking, team_id: e.target.value})} required>
              <option value="">-- Select Team --</option>
              {teams.map(t => <option key={t.id} value={t.id}>{t.name} ({t.players.length} members)</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Escape Room</label>
            <select className="form-select" value={newBooking.room_id} onChange={e => setNewBooking({...newBooking, room_id: e.target.value})} required>
              <option value="">-- Select Room --</option>
              {rooms.map(r => <option key={r.id} value={r.id}>{r.name} (Cap: {r.capacity})</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Start Time</label>
            <input 
              type="datetime-local" 
              className="form-input" 
              value={newBooking.start_time} 
              onChange={e => setNewBooking({...newBooking, start_time: e.target.value})} 
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Confirm Booking</button>
        </form>
      </Modal>
    </div>
  );
};

export default Bookings;
