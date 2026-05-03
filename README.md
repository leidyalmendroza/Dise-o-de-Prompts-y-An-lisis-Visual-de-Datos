# Solución Informática - Diseño de Prompts y Análisis Visual

Propuesta de solución informática para la estimulación temprana en niños de 0 a 3 años en contextos vulnerables. Proyecto de **Leidy González Montenegro** para el programa SABER CONOCER (KNOW-IT).

---

## 📁 Estructura del Proyecto

```
Solucion Informatica/
│
├── 📄 index.html                    (HTML principal - punto de entrada)
│
├── 📂 css/                          (Estilos modularizados)
│   ├── variables.css                (Variables globales y colores)
│   ├── base.css                     (Estilos base y tipografía)
│   ├── navigation.css               (Navegación fija)
│   ├── hero.css                     (Sección hero con blobs)
│   ├── components.css               (Componentes reutilizables)
│   ├── tables.css                   (Estilos de tablas)
│   ├── charts.css                   (Estilos de gráficas)
│   ├── backgrounds.css              (Fondos y variaciones)
│   ├── animations.css               (Animaciones y transiciones)
│   ├── footer.css                   (Pie de página)
│   └── responsive.css               (Diseño responsivo)
│
├── 📂 js/                           (JavaScript modularizado)
│   ├── config.js                    (Configuración global y datos)
│   ├── image-loader.js              (Gestor de carga de imágenes)
│   ├── table-manager.js             (Gestor de tabla de datos)
│   ├── chart-manager.js             (Gestor de gráficas Chart.js)
│   └── main.js                      (Punto de entrada - orquestador)
│
├── 📂 assets/                       (Recursos (vacío inicialmente))
│
└── 📄 README.md                     (Este archivo)
```

---

## 🎨 Arquitectura CSS

### Sistema de Colores (CSS Variables)

```css
--mint:       #7ECEC4  (primario)
--peach:      #F4A89A  (secundario)
--yellow:     #F9D77E  (terciario)
--lavender:   #B8A9E3  (cuaternario)
--white:      #FFFFFF
--cream:      #FAFAF7  (fondo)
--dark:       #2D2D2D  (texto)
```

### Estructura CSS (Orden de Carga)

1. **variables.css** - Variables globales, reset CSS
2. **base.css** - Estilos generales (body, h1-h6, p, a)
3. **navigation.css** - Navegación fija superior
4. **hero.css** - Sección hero, blobs, animaciones de entrada
5. **components.css** - Cards, chips, badges, componentes reutilizables
6. **tables.css** - Estilos de tablas y celdas
7. **charts.css** - Contenedores de gráficas
8. **backgrounds.css** - Clases de fondos (bg-light, bg-mint-soft)
9. **animations.css** - @keyframes y clases de animación
10. **footer.css** - Pie de página
11. **responsive.css** - Media queries para mobile/tablet

### Ventajas de esta Arquitectura

✅ **Mantenibilidad** - Cada archivo tiene responsabilidad única  
✅ **Escalabilidad** - Agregar componentes sin afectar código existente  
✅ **Modularidad** - Reutilizar estilos en múltiples páginas  
✅ **Performance** - Se pueden cargar/cachear archivos selectivamente  
✅ **Organización** - Fácil encontrar y editar estilos  

---

## 🚀 Arquitectura JavaScript (Módulos ES6)

### config.js
- **Propósito**: Almacenar configuración global, colores, datos de tabla
- **Exporta**: `CONFIG`, `DATA`

```javascript
export const CONFIG = { colors: {...} }
export const DATA = { filas: [...] }
```

### image-loader.js
- **Propósito**: Gestionar carga de imágenes desde inputs
- **Exporta**: `loadImg()`, `initImageLoaders()`
- **Uso**: Permite cargar fotos en placeholders

### table-manager.js
- **Propósito**: Generar y poblar tabla de datos
- **Exporta**: `poblarTabla()`
- **Uso**: Llena `<tbody id="tabla-datos">` con datos de `config.js`

### chart-manager.js
- **Propósito**: Crear 5 gráficas con Chart.js
- **Exporta**: `crearChart1-5()`, `inicializarGraficas()`
- **Gráficas**:
  1. Problemas más frecuentes (barras)
  2. Causas principales (dona)
  3. Tipos de solución (barras horizontales)
  4. Nivel socioeconómico (pie)
  5. Crecimiento 2018-2024 (línea)

### main.js
- **Propósito**: Orquestador principal
- **Responsabilidades**:
  1. Detectar carga del DOM
  2. Inicializar tabla
  3. Inicializar cargadores de imagen
  4. Inicializar gráficas

---

## 📊 Datos de la Tabla

- **Total**: 20 registros
- **Columnas**: País | Problema | Causa | Tipo de Familia | Nivel Socioeconómico | Solución
- **Países**: Colombia, Perú, Bolivia, Ecuador, Venezuela, México, Chile, Argentina, Guatemala, Honduras, Paraguay, Uruguay, Rep. Dom.
- **Acceso**: Importado desde `config.js` → `DATA.filas[]`

---

## 🎯 Secciones HTML

| Sección | ID | Descripción |
|---------|----|----|
| Hero | N/A | Portada con animaciones fade-up |
| Problemática | problematica | 4 cards explicando la situación |
| Herramientas | herramientas | Grid de 6 herramientas usadas |
| Prompts | prompts | 3 bloques con prompts y respuestas |
| Fuentes | fuentes | Lista de 6 fuentes validadas |
| Base de Datos | datos | Tabla con 20 registros |
| Gráficas | graficas | 5 gráficas interactivas |
| Análisis | analisis | 4 hallazgos clave |
| Propuestas | N/A | 6 soluciones tecnológicas |
| Reflexión | reflexion | Reflexión final + conclusiones |

---

## 🔧 Instalación y Uso

### 1. Abrir en Navegador
```bash
# Simplemente abre index.html en tu navegador
# o usa un servidor local (recomendado para módulos ES6)
python -m http.server 8000
# Luego: http://localhost:8000
```

### 2. Agregar Imágenes
- Hay 5 placeholders para fotos
- Click en cualquier placeholder para cargar imagen
- Se convierte en imagen responsiva automáticamente

### 3. Modificar Datos
Edita `js/config.js`:
```javascript
export const DATA = {
  filas: [
    ['Colombia', 'Retraso en lenguaje', ...]
    // Agregar/editar filas aquí
  ]
}
```

### 4. Personalizar Colores
Edita `css/variables.css`:
```css
:root {
  --mint: #7ECEC4;  /* cambiar color primario */
  --peach: #F4A89A; /* cambiar color secundario */
  ...
}
```

---

## 📱 Responsive Design

El proyecto es **fully responsive** con breakpoints:

- **Desktop**: 960px (max-width container)
- **Tablet**: 768px (ajustes de grid)
- **Mobile**: 480px (columnas simples)

Se define en `css/responsive.css` con media queries completas.

---

## 🎨 Componentes Reutilizables

### Cards
```html
<div class="card">
  <div class="card-accent accent-mint"></div>
  <h3>Título</h3>
  <p>Contenido</p>
</div>
```

### Chips/Tags
```html
<span class="chip chip-mint">🤖 Texto</span>
```

### Badges
```html
<span class="badge b-muy-bajo">Nivel</span>
```

### Photo Placeholders
```html
<div class="photo-placeholder">
  <input type="file" accept="image/*" onchange="loadImg(this,'id-img')">
  <img id="id-img" src="">
  <span class="ph-icon">📸</span>
  <span>Instrucciones</span>
</div>
```

---

## ⚡ Performance

- ✅ CSS modular (carga incremental)
- ✅ JavaScript con módulos ES6 (lazy loading)
- ✅ Animaciones optimizadas (transform, opacity)
- ✅ Chart.js cargado desde CDN
- ✅ Imágenes optimizadas (aspect-ratio)

---

## 🔍 Validación

La solución incluye:
- ✅ HTML5 semántico
- ✅ CSS válido (variables CSS)
- ✅ JavaScript ES6+ (módulos)
- ✅ Accesibilidad básica (colores, contraste)
- ✅ Responsividad probada

---

## 👩‍💻 Autor

**Leidy González Montenegro**  
SABER CONOCER (KNOW-IT) · 1565 · 24 · 2025

Herramientas utilizadas:
- Claude (Anthropic) - IA para generación de contenido
- Chart.js - Visualización de datos
- HTML5/CSS3/JavaScript ES6 - Desarrollo web
- Microsoft Excel - Organización de datos
- Google Scholar - Validación académica
- UNICEF/BID - Fuentes institucionales

---

## 📝 Licencia

Proyecto educativo para el programa SABER CONOCER.

---

## 🚀 Próximas Mejoras Sugeridas

1. **Backend** - API en Node.js/Flask para datos dinámicos
2. **Base de datos** - MongoDB/PostgreSQL para tabla escalable
3. **Autenticación** - Sistema de login para usuarios
4. **PWA** - Convertir a Progressive Web App
5. **i18n** - Internacionalización (múltiples idiomas)
6. **Testing** - Jest para testing de componentes
7. **CI/CD** - GitHub Actions para despliegue automático
