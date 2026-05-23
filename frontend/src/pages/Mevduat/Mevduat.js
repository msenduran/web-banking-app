import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';
import Alert from '../../components/Alert/Alert';
import Loader from '../../components/Loader/Loader';
import api from '../../services/api';

export default function Mevduat() {
  const [mevduatlar, setMevduatlar] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ account_id: '', amount: '', interest_rate: '10', duration_days: '90' });
  const [alert, setAlert] = useState({ type: '', message: '' });

  const fetchMevduat = () => {
    api.get('/mevduat').then((r) => setMevduatlar(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMevduat();
    api.get('/accounts').then((r) => setAccounts(r.data));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/mevduat', form);
      setAlert({ type: 'success', message: 'Vadeli mevduat açıldı' });
      setShowModal(false);
      fetchMevduat();
    } catch (err) {
      setAlert({ type: 'danger', message: err.response?.data?.message || 'İşlem başarısız' });
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Mevduatı iptal edip tutarı iade almak istiyor musunuz?')) return;
    try {
      await api.delete(`/mevduat/${id}`);
      setAlert({ type: 'success', message: 'Mevduat iptal edildi' });
      fetchMevduat();
    } catch {
      setAlert({ type: 'danger', message: 'İptal başarısız' });
    }
  };

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Vadeli Mevduatlarım</h5>
            <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>+ Mevduat Aç</button>
          </div>
          <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />
          {loading ? <Loader /> : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr><th>Tutar</th><th>Faiz %</th><th>Vade (gün)</th><th>Vade Tarihi</th><th>Kazanılan Faiz</th><th>Durum</th><th>İşlem</th></tr>
                </thead>
                <tbody>
                  {mevduatlar.map((m) => (
                    <tr key={m.id}>
                      <td>{Number(m.amount).toLocaleString('tr-TR')} ₺</td>
                      <td>%{m.interest_rate}</td>
                      <td>{m.duration_days} gün</td>
                      <td>{new Date(m.maturity_date).toLocaleDateString('tr-TR')}</td>
                      <td>{Number(m.earned_interest).toLocaleString('tr-TR')} ₺</td>
                      <td><Badge status={m.status} /></td>
                      <td>
                        {m.status === 'active' && (
                          <button className="btn btn-outline-danger btn-sm" onClick={() => handleCancel(m.id)}>İptal</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {showModal && (
            <Modal title="Vadeli Mevduat Aç" onClose={() => setShowModal(false)}>
              <form onSubmit={handleCreate}>
                <div className="mb-3">
                  <label className="form-label">Hesap</label>
                  <select className="form-select" required value={form.account_id}
                    onChange={(e) => setForm({ ...form, account_id: e.target.value })}>
                    <option value="">Seçiniz</option>
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id}>{a.account_number} — {a.balance} ₺</option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Tutar (₺)</label>
                  <input type="number" className="form-control" min="1000" required
                    value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Yıllık Faiz Oranı (%)</label>
                  <input type="number" className="form-control" step="0.1" required
                    value={form.interest_rate} onChange={(e) => setForm({ ...form, interest_rate: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Vade Süresi</label>
                  <select className="form-select" value={form.duration_days}
                    onChange={(e) => setForm({ ...form, duration_days: e.target.value })}>
                    <option value="30">30 gün</option>
                    <option value="90">90 gün</option>
                    <option value="180">180 gün</option>
                    <option value="365">365 gün</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">Mevduat Aç</button>
              </form>
            </Modal>
          )}
        </main>
      </div>
    </>
  );
}
