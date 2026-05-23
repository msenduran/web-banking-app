const config = {
  active: { label: 'Aktif', cls: 'bg-success' },
  pending: { label: 'Bekliyor', cls: 'bg-warning text-dark' },
  paid: { label: 'Ödendi', cls: 'bg-info' },
  cancelled: { label: 'İptal', cls: 'bg-danger' },
  frozen: { label: 'Donduruldu', cls: 'bg-secondary' },
  closed: { label: 'Kapalı', cls: 'bg-dark' },
  matured: { label: 'Vadesi Doldu', cls: 'bg-primary' },
};

export default function Badge({ status }) {
  const { label, cls } = config[status] || { label: status, cls: 'bg-secondary' };
  return <span className={`badge ${cls}`}>{label}</span>;
}
