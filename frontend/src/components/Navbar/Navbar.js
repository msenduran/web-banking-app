import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">WebBank</Link>
        <div className="d-flex align-items-center gap-3">
          <span className="text-white">{user?.name}</span>
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
            Çıkış
          </button>
        </div>
      </div>
    </nav>
  );
}
