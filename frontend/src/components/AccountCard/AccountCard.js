import Badge from '../Badge/Badge';

export default function AccountCard({ account }) {
  const typeLabel = account.account_type === 'checking' ? 'Vadesiz' : 'Tasarruf';

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <p className="text-muted small mb-1">{typeLabel} Hesap</p>
            <p className="text-muted small mb-2">{account.account_number}</p>
          </div>
          <Badge status={account.status} />
        </div>
        <h3 className="fw-bold text-primary mt-2">
          {Number(account.balance).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} {account.currency}
        </h3>
      </div>
    </div>
  );
}
