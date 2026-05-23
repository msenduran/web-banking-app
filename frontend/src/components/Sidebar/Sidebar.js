import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/accounts', label: 'Hesaplarım', icon: '💳' },
  { to: '/transactions', label: 'İşlemler', icon: '📋' },
  { to: '/transfer', label: 'Transfer', icon: '↔️' },
  { to: '/credit', label: 'Kredi', icon: '🏦' },
  { to: '/mevduat', label: 'Mevduat', icon: '💰' },
  { to: '/profile', label: 'Profil', icon: '👤' },
];

export default function Sidebar() {
  return (
    <div className="d-flex flex-column bg-light border-end" style={{ width: 220, minHeight: '100vh' }}>
      <ul className="nav flex-column p-3 gap-1">
        {links.map((link) => (
          <li key={link.to} className="nav-item">
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `nav-link rounded px-3 py-2 ${isActive ? 'bg-primary text-white' : 'text-dark'}`
              }
            >
              {link.icon} {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
