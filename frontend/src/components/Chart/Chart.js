import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function MonthlyChart({ summary }) {
  const data = {
    labels: summary.map((s) => s.ay),
    datasets: [
      {
        label: 'Yatırma (₺)',
        data: summary.map((s) => s.toplam_yatirma),
        backgroundColor: 'rgba(13, 110, 253, 0.6)',
      },
      {
        label: 'Çekme (₺)',
        data: summary.map((s) => s.toplam_cekme),
        backgroundColor: 'rgba(220, 53, 69, 0.6)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { position: 'top' }, title: { display: true, text: 'Aylık İşlem Özeti' } },
  };

  return <Bar data={data} options={options} />;
}
