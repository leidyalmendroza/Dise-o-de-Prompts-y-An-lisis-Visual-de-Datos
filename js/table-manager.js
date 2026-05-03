/* ═══════════════════════════════════════════════════════════════════════════
   GESTOR DE TABLA
   ═══════════════════════════════════════════════════════════════════════════ */

import { DATA } from './config.js';

/**
 * Genera una fila de tabla HTML
 * @param {Array} fila - Array con datos de la fila
 * @param {number} indice - Índice de la fila
 * @returns {string} HTML de la fila
 */
function generarFilaHTML(fila, indice) {
  const [pais, problema, causa, tipoFamilia, nivel, solucion] = fila;

  let claseBadge = 'b-bajo';
  if (nivel === 'Muy bajo') {
    claseBadge = 'b-muyb';
  } else if (nivel === 'Medio-bajo') {
    claseBadge = 'b-med';
  }

  return `
    <tr>
      <td style="color:var(--light);font-size:12px;">${indice + 1}</td>
      <td>${pais}</td>
      <td>${problema}</td>
      <td>${causa}</td>
      <td>${tipoFamilia}</td>
      <td><span class="badge ${claseBadge}">${nivel}</span></td>
      <td>${solucion}</td>
    </tr>
  `;
}

/**
 * Llena la tabla con los datos de la base de datos
 */
export function poblarTabla() {
  const tbody = document.getElementById('tabla-datos');
  if (!tbody) return;

  tbody.innerHTML = DATA.filas.map((fila, indice) => generarFilaHTML(fila, indice)).join('');
}
