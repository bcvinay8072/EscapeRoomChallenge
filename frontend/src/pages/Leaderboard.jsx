import { useState, useEffect } from 'react';
import api from '../services/api';
import { Trophy, Medal, Timer } from 'lucide-react';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await api.get('/leaderboard');
        setLeaderboard(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '48px' }}>
        <Trophy size={64} color="var(--primary)" style={{ marginBottom: '16px' }} />
        <h1 className="page-title" style={{ fontSize: '3rem' }}>Global Leaderboard</h1>
        <p className="page-subtitle" style={{ fontSize: '1.2rem' }}>Top teams ranked by successful escapes and fastest times</p>
      </div>

      <div className="table-container glass" style={{ maxWidth: '900px', margin: '0 auto' }}>
        <table className="table" style={{ fontSize: '1.1rem' }}>
          <thead>
            <tr>
              <th style={{ width: '80px', textAlign: 'center' }}>Rank</th>
              <th>Team Name</th>
              <th style={{ textAlign: 'center' }}>Successes</th>
              <th style={{ textAlign: 'right' }}>Best Time</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((team, index) => (
              <tr key={team.team_id} style={index < 3 ? { background: 'rgba(255,255,255,0.03)' } : {}}>
                <td style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                  {index === 0 && <Medal color="#fbbf24" size={28} />}
                  {index === 1 && <Medal color="#94a3b8" size={28} />}
                  {index === 2 && <Medal color="#b45309" size={28} />}
                  {index > 2 && `#${team.rank}`}
                </td>
                <td style={{ fontWeight: 600, color: index < 3 ? 'var(--primary)' : 'var(--text-main)' }}>
                  {team.team_name}
                </td>
                <td style={{ textAlign: 'center' }}>
                  <span className="badge badge-success" style={{ fontSize: '1rem', padding: '6px 16px' }}>
                    {team.successful_completions}
                  </span>
                </td>
                <td style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                  <Timer size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                  {team.fastest_completion_time ? `${team.fastest_completion_time} min` : 'N/A'}
                </td>
              </tr>
            ))}
            {leaderboard.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No teams have completed a challenge yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
