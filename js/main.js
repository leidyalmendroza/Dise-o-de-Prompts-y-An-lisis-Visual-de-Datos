/* ═══════════════════════════════════════════════════════════════════════════
   ARCHIVO PRINCIPAL - PUNTO DE ENTRADA
   ═══════════════════════════════════════════════════════════════════════════ */

import { poblarTabla } from './table-manager.js';
import { inicializarGraficas } from './chart-manager.js';
import { initImageLoaders } from './image-loader.js';
import { inicializarBotonDescarga } from './export-manager.js';

/**
 * Inicializa toda la aplicación
 */
function inicializarApp() {
  // Esperar a que el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      iniciarComponentes();
    });
  } else {
    iniciarComponentes();
  }
}

/**
 * Inicia todos los componentes
 */
function iniciarComponentes() {
  console.log('🚀 Inicializando aplicación...');

  // 1. Llenar tabla con datos
  poblarTabla();
  console.log('✓ Tabla de datos poblada');

  // 2. Inicializar carga de imágenes
  initImageLoaders();
  console.log('✓ Cargadores de imagen inicializados');

  // 3. Inicializar botón de descarga
  inicializarBotonDescarga();
  console.log('✓ Botón de descarga configurado');

  // 4. Crear gráficas (con pequeño delay para Chart.js)
  setTimeout(() => {
    inicializarGraficas();
    console.log('✓ Gráficas creadas');
  }, 100);

  console.log('✅ Aplicación lista');
}

// Ejecutar cuando el script cargue
inicializarApp();
