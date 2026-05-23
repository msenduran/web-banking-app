import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import Alert from '../../components/Alert/Alert';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', form);
      setSuccess('Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Kayıt başarısız');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-sm" style={{ width: 450 }}>
        <div className="card-body p-4">
          <h4 className="card-title text-center fw-bold text-primary mb-4">Yeni Hesap Oluştur</h4>
          <Alert type="danger" message={error} onClose={() => setError('')} />
          <Alert type="success" message={success} />
          <form onSubmit={handleSubmit}>
            {['name', 'email', 'phone', 'address'].map((field) => (
              <div className="mb-3" key={field}>
                <label className="form-label text-capitalize">{field === 'name' ? 'Ad Soyad' : field === 'phone' ? 'Telefon' : field === 'address' ? 'Adres' : field}</label>
                <input type={field === 'email' ? 'email' : 'text'} className="form-control"
                  value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  required={['name', 'email'].includes(field)} />
              </div>
            ))}
            <div className="mb-3">
              <label className="form-label">Parola</label>
              <input type="password" className="form-control" required
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary w-100">Kayıt Ol</button>
          </form>
          <p className="text-center mt-3 mb-0 small">
            Zaten hesabınız var mı? <Link to="/login">Giriş Yap</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
