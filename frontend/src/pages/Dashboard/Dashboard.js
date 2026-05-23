import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Sidebar from '../../components/Sidebar/Sidebar';
import AccountCard from '../../components/AccountCard/AccountCard';
import TransactionTable from '../../components/TransactionTable/TransactionTable';
import MonthlyChart from '../../components/Chart/Chart';
import Loader from '../../components/Loader/Loader';
import api from '../../services/api';

export default function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/accounts'),
      api.get('/transactions?limit=5'),
      api.get('/reports/monthly-summary'),
    ]).then(([a, t, s]) => {
      setAccounts(a.data);
      setTransactions(t.data);
      setSummary(s.data);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <h5 className="fw-bold mb-4">Hesap Özetim</h5>
          <div className="row g-3 mb-4">
            {accounts.map((a) => (
              <div className="col-md-4" key={a.id}>
                <AccountCard account={a} />
              </div>
            ))}
          </div>
          <div className="row g-3">
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <MonthlyChart summary={summary} />
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-white fw-semibold">Son İşlemler</div>
                <div className="card-body p-0">
                  <TransactionTable transactions={transactions} />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
