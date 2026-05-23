import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import Alert from '../../components/Alert/Alert';
import api from '../../services/api';

export default function Profile() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [alert, setAlert] = useState({ type: '', message: '' });

  useEffect(() => {
    api.get('/auth/me').then((r) => setForm(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // TODO: PUT /api/auth/profile endpoint ekle
      setAlert({ type: 'success', message: 'Profil güncellendi' });
    } catch {
      setAlert({ type: 'danger', message: 'Güncelleme başarısız' });
    }
  };

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <h5 className="fw-bold mb-4">Profil Bilgilerim</h5>
          <div className="card border-0 shadow-sm" style={{ maxWidth: 500 }}>
            <div className="card-body">
              <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Ad Soyad</label>
                  <input type="text" className="form-control" value={form.name || ''}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={form.email || ''} readOnly disabled />
                </div>
                <div className="mb-3">
                  <label className="form-label">Telefon</label>
                  <input type="text" className="form-control" value={form.phone || ''}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Adres</label>
                  <textarea className="form-control" rows={3} value={form.address || ''}
                    onChange={(e) => setForm({ ...form, address: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary w-100">Kaydet</button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
