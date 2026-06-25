'use client';

import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const lineData = {
    labels: ['Categoria A', 'Categoria B', 'Categoria C'],
    datasets: [
      {
        label: 'Promedio por categoría',
        data: [10, 20, 30],
        borderColor: '#ff5b84',
        backgroundColor: '#ff5b84',
        tension: 0.4,
        fill: false
      }
    ]
  };

  const pieData = {
    labels: ['Marca A', 'Marca B', 'Marca C'],
    datasets: [
      {
        data: [5, 10, 15],
        backgroundColor: [
          '#ff5b84', // Rosado
          '#3d9be9', // Azul
          '#f8c75a'  // Amarillo
        ],
        borderColor: '#ffffff',
        borderWidth: 2
      }
    ]
  };

  const pieOptions = {
    plugins: {
      legend: {
        position: 'top' as const
      }
    }
  };

  return (
    <main
      style={{
        padding: '30px',
        backgroundColor: '#f8fafc',
        minHeight: '100vh',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      <h1
        style={{
          fontSize: '40px',
          fontWeight: 'bold',
          marginBottom: '10px'
        }}
      >
        Dashboard Productos
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          marginTop: '30px'
        }}
      >
        <div
          style={{
            backgroundColor: '#ffffff',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}
        >
          <h2>Promedio por Categoría</h2>
          <Line data={lineData} />
        </div>

        <div
          style={{
            backgroundColor: '#ffffff',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}
        >
          <h2>Cantidad de Productos por Marca</h2>
          <Pie data={pieData} options={pieOptions} />
        </div>
      </div>
    </main>
  );
}