import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';
import Alert from '../../components/Alert/Alert';
import Loader from '../../components/Loader/Loader';
import api from '../../services/api';

export default function Credit() {
  const [credits, setCredits] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ account_id: '', amount: '', interest_rate: '1.5', installments: '12', purpose: '' });
  const [alert, setAlert] = useState({ type: '', message: '' });

  const fetchCredits = () => {
    api.get('/credits').then((r) => setCredits(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCredits();
    api.get('/accounts').then((r) => setAccounts(r.data));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/credits', form);
      setAlert({ type: 'success', message: 'Kredi başvurunuz alındı' });
      setShowModal(false);
      fetchCredits();
    } catch (err) {
      setAlert({ type: 'danger', message: 'Başvuru başarısız' });
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Krediyi iptal etmek istiyor musunuz?')) return;
    try {
      await api.delete(`/credits/${id}`);
      setAlert({ type: 'success', message: 'Kredi iptal edildi' });
      fetchCredits();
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
            <h5 className="fw-bold mb-0">Kredilerim</h5>
            <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>+ Kredi Başvurusu</button>
          </div>
          <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />
          {loading ? <Loader /> : (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr><th>Tutar</th><th>Faiz %</th><th>Taksit</th><th>Aylık Ödeme</th><th>Durum</th><th>İşlem</th></tr>
                </thead>
                <tbody>
                  {credits.map((c) => (
                    <tr key={c.id}>
                      <td>{Number(c.amount).toLocaleString('tr-TR')} ₺</td>
                      <td>%{c.interest_rate}</td>
                      <td>{c.paid_installments}/{c.installments}</td>
                      <td>{Number(c.monthly_payment).toLocaleString('tr-TR')} ₺</td>
                      <td><Badge status={c.status} /></td>
                      <td>
                        {c.status === 'pending' && (
                          <button className="btn btn-outline-danger btn-sm" onClick={() => handleCancel(c.id)}>İptal</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {showModal && (
            <Modal title="Kredi Başvurusu" onClose={() => setShowModal(false)}>
              <form onSubmit={handleCreate}>
                <div className="mb-3">
                  <label className="form-label">Hesap</label>
                  <select className="form-select" required value={form.account_id}
                    onChange={(e) => setForm({ ...form, account_id: e.target.value })}>
                    <option value="">Seçiniz</option>
                    {accounts.map((a) => <option key={a.id} value={a.id}>{a.account_number}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Tutar (₺)</label>
                  <input type="number" className="form-control" min="1000" required
                    value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Faiz Oranı (%)</label>
                  <input type="number" className="form-control" step="0.1" required
                    value={form.interest_rate} onChange={(e) => setForm({ ...form, interest_rate: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Taksit Sayısı</label>
                  <select className="form-select" value={form.installments}
                    onChange={(e) => setForm({ ...form, installments: e.target.value })}>
                    {[6, 12, 24, 36, 48, 60].map((n) => <option key={n} value={n}>{n} ay</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Kullanım Amacı</label>
                  <input type="text" className="form-control"
                    value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary w-100">Başvur</button>
              </form>
            </Modal>
          )}
        </main>
      </div>
    </>
  );
}
