import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { Plus } from 'lucide-react';

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPlayerName, setNewPlayerName] = useState('');

  const fetchPlayers = async () => {
    try {
      const res = await api.get('/players');
      setPlayers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!newPlayerName.trim()) return;
    try {
      await api.post('/players', { name: newPlayerName });
      setNewPlayerName('');
      setIsModalOpen(false);
      fetchPlayers();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Players</h1>
          <p className="page-subtitle">Manage registered players</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> Register Player
        </button>
      </div>

      <div className="table-container glass">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Team Status</th>
            </tr>
          </thead>
          <tbody>
            {players.map(player => (
              <tr key={player.id}>
                <td>#{player.id}</td>
                <td style={{ fontWeight: 500 }}>{player.name}</td>
                <td>
                  {player.teams && player.teams.length > 0 ? (
                    <span className="badge badge-info">{player.teams[0].name}</span>
                  ) : (
                    <span className="badge badge-warning">No Team</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register Player">
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label className="form-label">Player Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={newPlayerName} 
              onChange={e => setNewPlayerName(e.target.value)} 
              placeholder="Enter player name"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Register</button>
        </form>
      </Modal>
    </div>
  );
};

export default Players;
