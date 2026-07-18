import { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, UserPlus, DoorOpen, Trophy } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    players: 0,
    teams: 0,
    rooms: 0,
    topRooms: []
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [playersRes, teamsRes, roomsRes, topRoomsRes] = await Promise.all([
          api.get('/players'),
          api.get('/teams'),
          api.get('/rooms'),
          api.get('/leaderboard/top-rooms')
        ]);
        
        setStats({
          players: playersRes.data.length,
          teams: teamsRes.data.length,
          rooms: roomsRes.data.length,
          topRooms: topRoomsRes.data
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to EscapeHQ System Overview</p>
      </div>

      <div className="grid-cards" style={{ marginBottom: '40px' }}>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p className="form-label">Total Players</p>
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>{stats.players}</h2>
            </div>
            <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '16px', borderRadius: '50%', color: 'var(--primary)' }}>
              <UserPlus size={32} />
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p className="form-label">Total Teams</p>
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>{stats.teams}</h2>
            </div>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '16px', borderRadius: '50%', color: 'var(--success)' }}>
              <Users size={32} />
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p className="form-label">Total Rooms</p>
              <h2 style={{ fontSize: '2.5rem', margin: 0 }}>{stats.rooms}</h2>
            </div>
            <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '16px', borderRadius: '50%', color: 'var(--secondary)' }}>
              <DoorOpen size={32} />
            </div>
          </div>
        </div>
      </div>

      <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Trophy color="var(--primary)" /> Top Escape Rooms
      </h2>
      <div className="table-container glass">
        <table className="table">
          <thead>
            <tr>
              <th>Room ID</th>
              <th>Room Name</th>
              <th>Successful Completions</th>
            </tr>
          </thead>
          <tbody>
            {stats.topRooms.map(room => (
              <tr key={room.room_id}>
                <td>#{room.room_id}</td>
                <td style={{ fontWeight: 600 }}>{room.name}</td>
                <td>
                  <span className="badge badge-success">{room.successful_completions}</span>
                </td>
              </tr>
            ))}
            {stats.topRooms.length === 0 && (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No completions yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
