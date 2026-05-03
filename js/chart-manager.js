/* ═══════════════════════════════════════════════════════════════════════════
   GESTOR DE GRÁFICAS CON CHART.JS
   ═══════════════════════════════════════════════════════════════════════════ */

import { CONFIG } from './config.js';

const { mint: mintC, peach: peachC, yellow: yellowC, lavender: lavC, blue: blueC, coral } = CONFIG.colors;

const basePlugins = {
  tooltip: {
    backgroundColor: 'rgba(32, 48, 47, 0.94)',
    padding: 12,
    titleFont: { size: 13, weight: 'bold' },
    bodyFont: { size: 12 },
    cornerRadius: 10,
  },
};

function axisGrid(color = 'rgba(32, 48, 47, 0.08)') {
  return {
    grid: { color },
    ticks: { color: '#5c6a68', font: { size: 11, weight: '600' } },
  };
}

/**
 * Crea la gráfica 1: Problemas más frecuentes
 */
export function crearChart1() {
  const ctx1 = document.getElementById('chart1');
  if (!ctx1) return;

  new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: ['Lenguaje', 'Emocional', 'Motor', 'Atención', 'Socialización', 'Exploración'],
      datasets: [
        {
          data: [9, 6, 5, 5, 3, 2],
          backgroundColor: [mintC, peachC, yellowC, lavC, blueC, coral],
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    },
    options: {
      plugins: {
        ...basePlugins,
        legend: { display: false },
      },
      scales: {
        x: axisGrid(),
        y: {
          ...axisGrid(),
          beginAtZero: true,
          ticks: { stepSize: 1 },
        },
      },
    },
  });
}

/**
 * Crea la gráfica 2: Causas principales (dona)
 */
export function crearChart2() {
  const ctx2 = document.getElementById('chart2');
  if (!ctx2) return;

  new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: ['Factores familiares', 'Factores socioeconómicos', 'Factores educativos', 'Factores territoriales'],
      datasets: [
        {
          data: [50, 25, 15, 10],
          backgroundColor: [mintC, peachC, yellowC, lavC],
          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    },
    options: {
      plugins: {
        ...basePlugins,
        legend: {
          position: 'bottom',
          labels: { color: '#5c6a68', font: { size: 11, weight: '700' }, boxWidth: 12, usePointStyle: true },
        },
      },
    },
  });
}

/**
 * Crea la gráfica 3: Tipos de solución tecnológica
 */
export function crearChart3() {
  const ctx3 = document.getElementById('chart3');
  if (!ctx3) return;

  new Chart(ctx3, {
    type: 'bar',
    data: {
      labels: ['App móvil', 'Recursos de audio', 'Plataforma web', 'Chatbot WhatsApp', 'Juegos interactivos'],
      datasets: [
        {
          data: [40, 25, 18, 12, 5],
          backgroundColor: [mintC, peachC, yellowC, lavC, blueC],
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      plugins: {
        ...basePlugins,
        legend: { display: false },
      },
      scales: {
        x: {
          ...axisGrid(),
          beginAtZero: true,
          max: 50,
          ticks: { callback: (v) => v + '%' },
        },
        y: axisGrid('rgba(32, 48, 47, 0.04)'),
      },
    },
  });
}

/**
 * Crea la gráfica 4: Nivel socioeconómico (pie)
 */
export function crearChart4() {
  const ctx4 = document.getElementById('chart4');
  if (!ctx4) return;

  new Chart(ctx4, {
    type: 'pie',
    data: {
      labels: ['Muy bajo', 'Bajo', 'Medio-bajo'],
      datasets: [
        {
          data: [60, 32, 8],
          backgroundColor: [peachC, yellowC, mintC],
          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    },
    options: {
      plugins: {
        ...basePlugins,
        legend: {
          position: 'bottom',
          labels: { color: '#5c6a68', font: { size: 11, weight: '700' }, boxWidth: 12, usePointStyle: true },
        },
      },
    },
  });
}

/**
 * Crea la gráfica 5: Crecimiento de programas (línea)
 */
export function crearChart5() {
  const ctx5 = document.getElementById('chart5');
  if (!ctx5) return;

  new Chart(ctx5, {
    type: 'line',
    data: {
      labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024'],
      datasets: [
        {
          label: 'Programas documentados',
          data: [4, 7, 14, 22, 28, 33, 38],
          borderColor: mintC,
          backgroundColor: `rgba(126, 206, 196, 0.15)`,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: mintC,
          pointRadius: 5,
          pointHoverRadius: 7,
        },
      ],
    },
    options: {
      plugins: {
        ...basePlugins,
        legend: { display: false },
      },
      scales: {
        x: axisGrid(),
        y: {
          ...axisGrid(),
          beginAtZero: true,
        },
      },
    },
  });
}

/**
 * Crea la grafica 6: Viabilidad comparativa de la solucion
 */
export function crearChart6() {
  const ctx6 = document.getElementById('chart6');
  if (!ctx6) return;

  new Chart(ctx6, {
    type: 'radar',
    data: {
      labels: ['Costo bajo', 'Uso offline', 'Facilidad', 'Impacto familiar', 'Escalabilidad', 'Accesibilidad'],
      datasets: [
        {
          label: 'App offline + audio',
          data: [92, 96, 88, 90, 84, 94],
          borderColor: mintC,
          backgroundColor: 'rgba(126, 206, 196, 0.22)',
          pointBackgroundColor: mintC,
          pointRadius: 4,
        },
        {
          label: 'Solo plataforma web',
          data: [62, 38, 66, 58, 78, 45],
          borderColor: peachC,
          backgroundColor: 'rgba(244, 168, 154, 0.16)',
          pointBackgroundColor: peachC,
          pointRadius: 4,
        },
      ],
    },
    options: {
      plugins: {
        ...basePlugins,
        legend: {
          position: 'bottom',
          labels: { color: '#5c6a68', font: { size: 11, weight: '700' }, usePointStyle: true },
        },
      },
      scales: {
        r: {
          angleLines: { color: 'rgba(32, 48, 47, 0.08)' },
          grid: { color: 'rgba(32, 48, 47, 0.08)' },
          pointLabels: { color: '#20302f', font: { size: 11, weight: '700' } },
          suggestedMin: 0,
          suggestedMax: 100,
          ticks: { display: false },
        },
      },
    },
  });
}

/**
 * Inicializa todas las gráficas
 */
export function inicializarGraficas() {
  // Esperar a que Chart.js esté disponible
  if (typeof Chart === 'undefined') {
    console.error('Chart.js no está cargado');
    return;
  }

  crearChart1();
  crearChart2();
  crearChart3();
  crearChart4();
  crearChart5();
  crearChart6();
}
