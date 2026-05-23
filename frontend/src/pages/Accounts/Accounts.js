import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import AccountCard from '../../components/AccountCard/AccountCard';
import Modal from '../../components/Modal/Modal';
import Alert from '../../components/Alert/Alert';
import Loader from '../../components/Loader/Loader';
import api from '../../services/api';

export default function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ account_type: 'checking', currency: 'TRY' });
  const [alert, setAlert] = useState({ type: '', message: '' });

  const fetchAccounts = () => {
    api.get('/accounts').then((r) => setAccounts(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchAccounts(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/accounts', form);
      setAlert({ type: 'success', message: 'Hesap oluşturuldu' });
      setShowModal(false);
      fetchAccounts();
    } catch (err) {
      setAlert({ type: 'danger', message: 'Hata oluştu' });
    }
  };

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="fw-bold mb-0">Hesaplarım</h5>
            <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>+ Yeni Hesap</button>
          </div>
          <Alert type={alert.type} message={alert.message} onClose={() => setAlert({ type: '', message: '' })} />
          {loading ? <Loader /> : (
            <div className="row g-3">
              {accounts.map((a) => (
                <div className="col-md-4" key={a.id}>
                  <AccountCard account={a} />
                </div>
              ))}
            </div>
          )}
          {showModal && (
            <Modal title="Yeni Hesap Aç" onClose={() => setShowModal(false)}>
              <form onSubmit={handleCreate}>
                <div className="mb-3">
                  <label className="form-label">Hesap Türü</label>
                  <select className="form-select" value={form.account_type}
                    onChange={(e) => setForm({ ...form, account_type: e.target.value })}>
                    <option value="checking">Vadesiz</option>
                    <option value="savings">Tasarruf</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Para Birimi</label>
                  <select className="form-select" value={form.currency}
                    onChange={(e) => setForm({ ...form, currency: e.target.value })}>
                    <option value="TRY">TRY</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">Oluştur</button>
              </form>
            </Modal>
          )}
        </main>
      </div>
    </>
  );
}
