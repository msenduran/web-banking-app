import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import TransactionTable from '../../components/TransactionTable/TransactionTable';
import Pagination from '../../components/Pagination/Pagination';
import Modal from '../../components/Modal/Modal';
import Alert from '../../components/Alert/Alert';
import Loader from '../../components/Loader/Loader';
import api from '../../services/api';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // 'deposit' | 'withdraw'
  const [form, setForm] = useState({ account_id: '', amount: '', description: '' });
  const [alert, setAlert] = useState({ type: '', message: '' });

  const fetchTransactions = () => {
    setLoading(true);
    api.get(`/transactions?page=${page}&limit=20`)
      .then((r) => setTransactions(r.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchTransactions(); }, [page]);
  useEffect(() => { api.get('/accounts').then((r) => setAccounts(r.data)); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/transactions/${modal}`, form);
      setAlert({ type: 'success', message: 'İşlem başarılı' });
      setModal(null);
      fetchTransactions();
    } catch (err) {
      setAlert({ type: 'danger', message: err.response?.data?.message || 'İşlem başarısız' });
    }
  };

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">İşlem Geçmişi</h5>
            <div className="d-flex gap-2">
              <button className="btn btn-success btn-sm" onClick={() => setModal('deposit')}>Para Yatır</button>
              <button className="btn btn-danger btn-sm" onClick={() => setModal('withdraw')}>Para Çek</button>
            </div>
          </div>
          <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />
          {loading ? <Loader /> : (
            <>
              <div className="card border-0 shadow-sm mb-3">
                <div className="card-body p-0">
                  <TransactionTable transactions={transactions} />
                </div>
              </div>
              <Pagination page={page} hasMore={transactions.length === 20}
                onPrev={() => setPage((p) => p - 1)} onNext={() => setPage((p) => p + 1)} />
            </>
          )}
          {modal && (
            <Modal title={modal === 'deposit' ? 'Para Yatır' : 'Para Çek'} onClose={() => setModal(null)}>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Hesap</label>
                  <select className="form-select" required
                    value={form.account_id} onChange={(e) => setForm({ ...form, account_id: e.target.value })}>
                    <option value="">Seçiniz</option>
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id}>{a.account_number} — {a.balance} ₺</option>
                    ))}
                  </select>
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
                <button type="submit" className="btn btn-primary w-100">Onayla</button>
              </form>
            </Modal>
          )}
        </main>
      </div>
    </>
  );
}
