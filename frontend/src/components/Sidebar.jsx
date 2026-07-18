import { NavLink } from 'react-router-dom';
import { Home, Users, UserPlus, DoorOpen, CalendarDays, CheckCircle, Trophy } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
    { name: 'Players', path: '/players', icon: <UserPlus size={20} /> },
    { name: 'Teams', path: '/teams', icon: <Users size={20} /> },
    { name: 'Rooms', path: '/rooms', icon: <DoorOpen size={20} /> },
    { name: 'Bookings', path: '/bookings', icon: <CalendarDays size={20} /> },
    { name: 'Challenges', path: '/challenges', icon: <CheckCircle size={20} /> },
    { name: 'Leaderboard', path: '/leaderboard', icon: <Trophy size={20} /> },
  ];

  return (
    <nav className="sidebar glass">
      <div className="brand">
        <Trophy size={28} color="var(--primary)" />
        EscapeHQ
      </div>
      <div className="nav-links">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Sidebar;
