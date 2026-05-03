import { DATA } from './config.js';

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generarExcelHTML() {
  const headers = [
    '#',
    'País',
    'Problema identificado',
    'Causa principal',
    'Tipo de familia',
    'Nivel socioeconómico',
    'Solución tecnológica propuesta',
  ];

  const fuentes = [
    ['UNICEF Data', 'https://data.unicef.org/topic/early-childhood-development/'],
    ['UNICEF América Latina y el Caribe', 'https://www.unicef.org/lac/en/topics/early-childhood-development'],
    ['BID - Desarrollo infantil temprano', 'https://www.iadb.org/en/who-we-are/topics/social-protection/early-childhood-development'],
    ['OPS/OMS - Desarrollo infantil', 'https://www.paho.org/en/news/28-8-2025-paho-launches-tool-monitor-early-child-development-latin-america'],
    ['Banco Mundial - Early Learning Partnership', 'https://www.worldbank.org/en/programs/early-learning-partnership'],
    ['Banco Mundial - Tecnologías digitales en educación', 'https://www.worldbank.org/education/ict'],
  ];

  const rows = DATA.filas
    .map((fila, idx) => {
      const cells = [idx + 1, ...fila].map((cell) => `<td>${escapeHTML(cell)}</td>`).join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');

  const sourceRows = fuentes
    .map(([name, url]) => `<tr><td>${escapeHTML(name)}</td><td><a href="${url}">${url}</a></td></tr>`)
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Calibri, Arial, sans-serif; color: #20302f; }
    h1 { color: #247e76; font-size: 24px; margin: 0 0 6px; }
    .subtitle { color: #5c6a68; font-size: 13px; margin-bottom: 18px; }
    .note { background: #fff8df; border: 1px solid #f2d46f; padding: 12px; margin: 18px 0; }
    table { border-collapse: collapse; width: 100%; table-layout: fixed; }
    th { background: #247e76; color: #ffffff; font-weight: 700; text-align: center; }
    th, td { border: 1px solid #c8dfdb; padding: 10px; vertical-align: top; white-space: normal; }
    td { background: #ffffff; font-size: 12px; }
    tr:nth-child(even) td { background: #eefaf7; }
    .num { width: 38px; }
    .pais { width: 90px; }
    .wide { width: 220px; }
    .level { width: 130px; }
    .sources th { background: #f4a89a; }
  </style>
</head>
<body>
  <h1>Base de datos - Estimulación temprana y solución informática</h1>
  <div class="subtitle">Proyecto de Leidy González Montenegro · Diseño de prompts y análisis visual de datos</div>
  <div class="note">Base de datos académica estructurada para análisis visual. Los registros se organizaron a partir de patrones revisados en fuentes institucionales enlazadas al final.</div>
  <table>
    <thead>
      <tr>
        <th class="num">${headers[0]}</th>
        <th class="pais">${headers[1]}</th>
        <th class="wide">${headers[2]}</th>
        <th class="wide">${headers[3]}</th>
        <th>${headers[4]}</th>
        <th class="level">${headers[5]}</th>
        <th class="wide">${headers[6]}</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <h1 style="margin-top:28px">Fuentes para validación</h1>
  <table class="sources">
    <thead><tr><th>Fuente</th><th>Link oficial</th></tr></thead>
    <tbody>${sourceRows}</tbody>
  </table>
</body>
</html>`;
}

export function descargarBaseDatos() {
  const excelHTML = generarExcelHTML();
  const blob = new Blob(['\ufeff', excelHTML], {
    type: 'application/vnd.ms-excel;charset=utf-8;',
  });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', 'base-datos-estimulacion-temprana-disenada.xls');
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function inicializarBotonDescarga() {
  const btn = document.getElementById('btn-descargar-csv');
  if (btn) {
    btn.textContent = 'Descargar Excel diseñado (.XLS)';
    btn.setAttribute('aria-label', 'Descargar base de datos en archivo Excel diseñado');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      descargarBaseDatos();
    });
  }
}
