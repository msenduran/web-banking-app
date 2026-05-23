import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import Alert from '../../components/Alert/Alert';
import api from '../../services/api';

export default function Transfer() {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({ from_account_id: '', target_account_number: '', amount: '', description: '' });
  const [alert, setAlert] = useState({ type: '', message: '' });

  useEffect(() => { api.get('/accounts').then((r) => setAccounts(r.data)); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/transactions/transfer', form);
      setAlert({ type: 'success', message: 'Transfer başarıyla tamamlandı' });
      setForm({ from_account_id: '', target_account_number: '', amount: '', description: '' });
    } catch (err) {
      setAlert({ type: 'danger', message: err.response?.data?.message || 'Transfer başarısız' });
    }
  };

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <h5 className="fw-bold mb-4">Havale / EFT</h5>
          <div className="card border-0 shadow-sm" style={{ maxWidth: 500 }}>
            <div className="card-body">
              <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Gönderen Hesap</label>
                  <select className="form-select" required value={form.from_account_id}
                    onChange={(e) => setForm({ ...form, from_account_id: e.target.value })}>
                    <option value="">Seçiniz</option>
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id}>{a.account_number} — {a.balance} ₺</option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Alıcı Hesap Numarası (IBAN)</label>
                  <input type="text" className="form-control" required
                    value={form.target_account_number}
                    onChange={(e) => setForm({ ...form, target_account_number: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Tutar (₺)</label>
                  <input type="number" className="form-control" min="1" step="0.01" required
                    value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Açıklama</label>
                  <input type="text" className="form-control"
                    value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary w-100">Transferi Gönder</button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
