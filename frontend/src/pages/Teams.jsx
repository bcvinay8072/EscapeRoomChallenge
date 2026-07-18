import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { Plus, UserPlus } from 'lucide-react';

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);
  
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');

  const [isAddPlayerModalOpen, setIsAddPlayerModalOpen] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [selectedPlayerId, setSelectedPlayerId] = useState('');

  const fetchData = async () => {
    try {
      const [teamsRes, playersRes] = await Promise.all([
        api.get('/teams'),
        api.get('/players')
      ]);
      setTeams(teamsRes.data);
      setPlayers(playersRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    try {
      await api.post('/teams', { name: newTeamName });
      setNewTeamName('');
      setIsCreateModalOpen(false);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.error || 'Error creating team');
    }
  };

  const handleAddPlayer = async (e) => {
    e.preventDefault();
    if (!selectedTeamId || !selectedPlayerId) return;
    try {
      await api.post(`/teams/${selectedTeamId}/players/${selectedPlayerId}`);
      setIsAddPlayerModalOpen(false);
      setSelectedTeamId('');
      setSelectedPlayerId('');
      fetchData();
    } catch (error) {
      alert(error.response?.data?.error || 'Error adding player to team');
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="page-title">Teams</h1>
          <p className="page-subtitle">Manage teams and members</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={() => setIsAddPlayerModalOpen(true)}>
            <UserPlus size={20} /> Add Member
          </button>
          <button className="btn btn-primary" onClick={() => setIsCreateModalOpen(true)}>
            <Plus size={20} /> Create Team
          </button>
        </div>
      </div>

      <div className="grid-cards">
        {teams.map(team => (
          <div key={team.id} className="glass-card">
            <h3 style={{ marginBottom: '16px', fontSize: '1.25rem' }}>{team.name}</h3>
            <p className="form-label">Members ({team.players.length})</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {team.players.map(player => (
                <li key={player.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    {player.name.charAt(0)}
                  </div>
                  {player.name}
                </li>
              ))}
              {team.players.length === 0 && (
                <li style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No members yet</li>
              )}
            </ul>
          </div>
        ))}
      </div>

      {/* Create Team Modal */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create Team">
        <form onSubmit={handleCreateTeam}>
          <div className="form-group">
            <label className="form-label">Team Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={newTeamName} 
              onChange={e => setNewTeamName(e.target.value)} 
              placeholder="Enter team name"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create</button>
        </form>
      </Modal>

      {/* Add Player to Team Modal */}
      <Modal isOpen={isAddPlayerModalOpen} onClose={() => setIsAddPlayerModalOpen(false)} title="Add Player to Team">
        <form onSubmit={handleAddPlayer}>
          <div className="form-group">
            <label className="form-label">Select Team</label>
            <select className="form-select" value={selectedTeamId} onChange={e => setSelectedTeamId(e.target.value)} required>
              <option value="">-- Choose Team --</option>
              {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Select Player</label>
            <select className="form-select" value={selectedPlayerId} onChange={e => setSelectedPlayerId(e.target.value)} required>
              <option value="">-- Choose Player --</option>
              {players.filter(p => !p.teams || p.teams.length === 0).map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <small style={{ color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>Only players without a team are shown.</small>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Player</button>
        </form>
      </Modal>
    </div>
  );
};

export default Teams;
