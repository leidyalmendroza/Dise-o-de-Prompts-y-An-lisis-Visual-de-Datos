/* ═══════════════════════════════════════════════════════════════════════════
   GESTOR DE CARGA DE IMÁGENES
   ═══════════════════════════════════════════════════════════════════════════ */

/**
 * Carga una imagen seleccionada desde un input de archivo
 * @param {HTMLInputElement} input - Input file element
 * @param {string} id - ID del elemento img donde mostrar
 */
export function loadImg(input, id) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = (e) => {
    const img = document.getElementById(id);
    img.src = e.target.result;
    img.style.display = 'block';

    // Ocultar el icono y el texto
    img.parentElement.querySelector('.ph-icon').style.display = 'none';
    img.parentElement.querySelectorAll('span:not(.ph-icon)').forEach((s) => {
      s.style.display = 'none';
    });
  };

  reader.readAsDataURL(file);
}

/**
 * Configura todos los elementos placeholder de foto
 */
export function initImageLoaders() {
  document.addEventListener('change', (e) => {
    if (e.target.type === 'file') {
      const id = e.target.getAttribute('onchange')?.match(/'([^']+)'/)?.[1];
      if (id) {
        loadImg(e.target, id);
      }
    }
  });
}
