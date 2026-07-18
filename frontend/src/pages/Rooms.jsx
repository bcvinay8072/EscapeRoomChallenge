import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { Plus } from 'lucide-react';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRoom, setNewRoom] = useState({
    name: '',
    capacity: '',
    difficulty: 'Easy',
    duration: 60
  });

  const fetchRooms = async () => {
    try {
      const res = await api.get('/rooms');
      setRooms(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    try {
      await api.post('/rooms', {
        ...newRoom,
        capacity: parseInt(newRoom.capacity),
        duration: parseInt(newRoom.duration)
      });
      setIsModalOpen(false);
      setNewRoom({ name: '', capacity: '', difficulty: 'Easy', duration: 60 });
      fetchRooms();
    } catch (error) {
      alert(error.response?.data?.error || 'Error creating room');
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Escape Rooms</h1>
          <p className="page-subtitle">Available challenges</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> Add Room
        </button>
      </div>

      <div className="grid-cards">
        {rooms.map(room => (
          <div key={room.id} className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{room.name}</h3>
              <span className={`badge ${room.difficulty === 'Hard' ? 'badge-error' : room.difficulty === 'Medium' ? 'badge-warning' : 'badge-success'}`}>
                {room.difficulty}
              </span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Capacity:</span>
                <span style={{ color: 'var(--text-main)' }}>{room.capacity} players</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Duration:</span>
                <span style={{ color: 'var(--text-main)' }}>{room.duration} mins</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Escape Room">
        <form onSubmit={handleCreateRoom}>
          <div className="form-group">
            <label className="form-label">Room Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={newRoom.name} 
              onChange={e => setNewRoom({...newRoom, name: e.target.value})} 
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Capacity (Players)</label>
            <input 
              type="number" 
              className="form-input" 
              value={newRoom.capacity} 
              onChange={e => setNewRoom({...newRoom, capacity: e.target.value})} 
              required
              min="1"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Difficulty</label>
            <select className="form-select" value={newRoom.difficulty} onChange={e => setNewRoom({...newRoom, difficulty: e.target.value})}>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Duration (Minutes)</label>
            <input 
              type="number" 
              className="form-input" 
              value={newRoom.duration} 
              onChange={e => setNewRoom({...newRoom, duration: e.target.value})} 
              required
              min="1"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Room</button>
        </form>
      </Modal>
    </div>
  );
};

export default Rooms;
