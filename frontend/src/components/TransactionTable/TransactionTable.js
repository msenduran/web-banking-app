export default function TransactionTable({ transactions }) {
  const typeLabel = {
    deposit: { text: 'Yatırma', cls: 'text-success' },
    withdraw: { text: 'Çekme', cls: 'text-danger' },
    transfer_in: { text: 'Gelen Transfer', cls: 'text-success' },
    transfer_out: { text: 'Giden Transfer', cls: 'text-danger' },
  };

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Tarih</th>
            <th>İşlem Türü</th>
            <th>Açıklama</th>
            <th className="text-end">Tutar</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 && (
            <tr><td colSpan={4} className="text-center text-muted py-4">İşlem bulunamadı</td></tr>
          )}
          {transactions.map((t) => {
            const info = typeLabel[t.type] || { text: t.type, cls: '' };
            return (
              <tr key={t.id}>
                <td className="text-muted small">{new Date(t.created_at).toLocaleDateString('tr-TR')}</td>
                <td><span className={info.cls}>{info.text}</span></td>
                <td>{t.description || '-'}</td>
                <td className={`text-end fw-semibold ${info.cls}`}>
                  {['deposit', 'transfer_in'].includes(t.type) ? '+' : '-'}
                  {Number(t.amount).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
