# 🧪 GUÍA DE VALIDACIÓN Y TESTING

**Última actualización**: Mayo 2026  
**Proyecto**: SABER CONOCER 1565 - Leidy González Montenegro

---

## 🔍 VALIDACIÓN LOCAL (SIN INTERNET)

### Paso 1: Verificar archivos existen

```powershell
# En PowerShell, dentro de c:\Users\Leidy\Desktop\Solucion Informatica

# Contar archivos
(Get-ChildItem -Recurse -File | Measure-Object).Count  # Debe ser ~27

# Ver estructura
tree /F

# Verificar archivos principales
Test-Path "index.html"            # TRUE
Test-Path "css"                   # TRUE (carpeta)
Test-Path "js"                    # TRUE (carpeta)
(Get-ChildItem css).Count         # 11 archivos
(Get-ChildItem js).Count          # 6 archivos
```

### Paso 2: Validar HTML

```bash
# Abrir en navegador
start index.html

# O con servidor local
python -m http.server 8000
# Luego ir a: http://localhost:8000
```

---

## ✅ CHECKLIST DE TESTING EN NAVEGADOR

### 1. CARGA INICIAL
- [ ] Página carga sin errores (Consola: 0 errores)
- [ ] Imagen hero con blobs animados (3 círculos de color)
- [ ] Navegación fija arriba (sticky)
- [ ] Autor aparece en hero
- [ ] Background gradientes suaves

### 2. NAVEGACIÓN
- [ ] Click en "HERRAMIENTAS" → scroll a sección
- [ ] Click en "PROMPTS" → scroll a sección
- [ ] Click en "FUENTES" → scroll a sección
- [ ] Click en "DATOS" → scroll a sección
- [ ] Click en "GRÁFICAS" → scroll a sección
- [ ] Click en "ANÁLISIS" → scroll a sección
- [ ] Click en "REFLEXIÓN" → scroll a sección
- [ ] Scroll regresa a nav correctamente

### 3. SECCIONES DE CONTENIDO
- [ ] PROBLEMÁTICA: 4 cards visibles
- [ ] HERRAMIENTAS: 6 tool cards con iconos
- [ ] METODOLOGÍA: 3 cards (Diseño → Generación → Análisis)
- [ ] PROMPTS: 3 prompts + 3 respuestas + justificaciones
- [ ] FUENTES: 6 referencias listadas
- [ ] ANÁLISIS: 4 hallazgos con números

### 4. TABLA DE DATOS
- [ ] Tabla visible con encabezados
- [ ] 20 registros de países
- [ ] Columnas: País, Problema, Causa, Familia, Nivel, Solución
- [ ] Badges de colores (bajo=peach, muy bajo=amarillo, medio=mint)
- [ ] Hover effects en filas (fondo cambia)

### 5. BOTÓN DESCARGA
- [ ] Botón "📥 Descargar Base de Datos" visible
- [ ] Click en botón → descarga archivo CSV
- [ ] Nombre archivo: `base-datos-estimulacion-TIMESTAMP.csv`
- [ ] Archivo contiene 20 registros + encabezados
- [ ] Abre correctamente en Excel

### 6. GRÁFICAS
```
Gráfica 1 - Problemas (BARRAS)
- [ ] Título: "Problemas Más Frecuentes"
- [ ] Eje Y: Retraso lenguaje, coordinación, etc
- [ ] Eje X: Números de apariciones
- [ ] Barras en color mint/peach

Gráfica 2 - Causas (DONA)
- [ ] Título: "Causas Principales"
- [ ] 4-5 segmentos con colores
- [ ] Leyenda debajo
- [ ] Porcentajes en hover

Gráfica 3 - Soluciones (BARRAS HORIZONTALES)
- [ ] Título: "Tipos de Solución"
- [ ] Apps, videos, plataformas, etc
- [ ] Barras horizontales de colores variados
- [ ] Números al lado

Gráfica 4 - Nivel Socioeconómico (PIE)
- [ ] Título: "Distribución Socioeconómica"
- [ ] Segmentos: Bajo, Muy bajo, Medio
- [ ] Colores consistentes con badges

Gráfica 5 - Crecimiento Temporal (LÍNEA)
- [ ] Título: "Tendencia 2018-2024"
- [ ] X: Años (2018 a 2024)
- [ ] Y: Número de casos
- [ ] Línea suave con puntos
- [ ] Área bajo la línea rellena
```

### 7. PLACEHOLDERS DE FOTOS
```
FOTO 1 (Hero)
- [ ] Input file visible
- [ ] Click → selector de archivos
- [ ] Seleccionar imagen → aparece en placeholder
- [ ] Icono foto desaparece
- [ ] Imagen se redimensiona bien

FOTO 2 (Herramientas)
- [ ] Similar a FOTO 1
- [ ] Funciona upload correctamente

FOTO 3 (IA/Prompts)
- [ ] Similar a FOTO 1
- [ ] Muestra respuesta de ChatGPT

FOTO 4 (Base de datos)
- [ ] Similar a FOTO 1
- [ ] Muestra screenshot de Excel

FOTO 5 (Gráficas)
- [ ] Similar a FOTO 1
- [ ] Muestra Power BI o similar
```

### 8. ANÁLISIS COMPARATIVO
- [ ] Sección visible entre gráficas y soluciones
- [ ] 2 columnas: "Situación actual" vs "Solución propuesta"
- [ ] Indicadores en ambas (% mejora, tiempo, costo)
- [ ] Visualmente claro el contraste

### 9. CONCLUSIONES TÉCNICAS
- [ ] Sección visible antes del footer
- [ ] Texto sobre integración IA-datos
- [ ] Enfoque en tecnología y innovación
- [ ] No repite reflexión

### 10. RESPONSIVIDAD
```
Desktop (1920px)
- [ ] Todas las secciones se ven bien
- [ ] Máximo ancho respetado (960px container)
- [ ] Gráficas lado a lado si es posible

Tablet (768px)
- [ ] Menos ancho pero sigue siendo legible
- [ ] Gráficas en una columna
- [ ] Fuente reducida pero legible
- [ ] Cards apiladas

Mobile (480px)
- [ ] Ajustes más agresivos
- [ ] Fuente pequeña pero legible
- [ ] Una columna en todo
- [ ] Nav sigue siendo sticky
- [ ] Botones siguen siendo clickeables
```

### 11. ANIMACIONES
- [ ] Página carga con fade-in suave
- [ ] Blobs del hero se mueven
- [ ] Hover en cards hace efecto (lift)
- [ ] Transiciones suaves (0.3s)
- [ ] Sin movimientos bruscos

### 12. COLORES Y TIPOGRAFÍA
```
Colores (en variables.css)
- [ ] Mint: #7ECEC4 (primario)
- [ ] Peach: #F4A89A (secundario)
- [ ] Yellow: #F9D77E (acento)
- [ ] Lavender: #B8A9E3 (acento)
- [ ] White: #FFFFFF (texto)
- [ ] Dark: #1A1A1A (fondo dark)

Tipografía
- [ ] Encabezados: Nunito (Google Fonts)
- [ ] Cuerpo: Quicksand (Google Fonts)
- [ ] Tamaños: clamp() responsivos
- [ ] Peso: 400 (regular), 600 (bold), 700 (heavy)
```

### 13. INTERACTIVIDAD
- [ ] Buttons tienen hover effect (color cambia)
- [ ] Links tienen underline en hover
- [ ] Inputs son focusables
- [ ] Select elementos funcionan bien
- [ ] Scroll smooth funciona

### 14. RENDIMIENTO
- [ ] Página carga en < 3 segundos
- [ ] 0 errores en consola
- [ ] 0 advertencias críticas
- [ ] No hay "console.error" statements
- [ ] Imágenes cargan rápido

---

## 🐛 DEBUGGING - Si algo NO funciona

### ERROR: "404 not found" al cargar CSS

```
❌ Problema: CSS no carga
✅ Solución:
   1. Verifica que la carpeta 'css' existe
   2. Verifica que los archivos .css están en css/
   3. Verifica la ruta en HTML: <link rel="stylesheet" href="css/variables.css">
   4. Recarga la página (Ctrl+F5 para forzar recarga)
```

### ERROR: "404 not found" al cargar JS

```
❌ Problema: JavaScript no carga
✅ Solución:
   1. Verifica que la carpeta 'js' existe
   2. Verifica que los archivos .js están en js/
   3. Verifica la ruta en HTML: <script src="js/config.js"></script>
   4. Verifica el orden: config.js primero, main.js último
   5. Abre DevTools (F12) → Console → busca errores
```

### ERROR: "Tabla no muestra datos"

```
❌ Problema: <tbody id="tabla-datos"></tbody> está vacío
✅ Solución:
   1. Abre DevTools (F12)
   2. Consola → escribe: console.log(CONFIG)
   3. Si undefined → config.js no cargó
   4. Si error → hay syntax error en config.js
   5. Verifica que table-manager.js carga datos de config.js
```

### ERROR: "Gráficas no aparecen"

```
❌ Problema: Canvas de Chart.js vacío
✅ Solución:
   1. Verifica que Chart.js CDN está en HTML
   2. Abre DevTools → Console → busca "Chart"
   3. Si error → Chart.js no cargó del CDN
   4. Verifica canvas IDs: chart1, chart2, chart3, chart4, chart5
   5. Recarga página (Ctrl+F5)
```

### ERROR: "Descargar CSV no funciona"

```
❌ Problema: Botón no descarga archivo
✅ Solución:
   1. Consola (F12) → escribe: descargarBaseDatos()
   2. Debe descargar archivo o dar error visible
   3. Si error → verificar export-manager.js línea 1-20
   4. Si funciona en consola pero no en botón → 
      verificar onclick="descargarBaseDatos()" en HTML
```

### ERROR: "Fotos no cargan"

```
❌ Problema: File input no funciona
✅ Solución:
   1. Verifica IDs: img-hero, img-tools, img-ia, img-excel, img-charts
   2. Consola → escribe: loadImg(document.querySelector('input'), 'img-hero')
   3. Si funciona → problema está en HTML event
   4. Verifica onchange="loadImg(this,'img-hero')"
```

### ERROR: "Página muy lenta"

```
❌ Problema: Rendimiento pobre
✅ Solución:
   1. DevTools → Performance → Record → scroll
   2. Busca frames rojos (laggy animations)
   3. Reduce blur en CSS (backdrop-filter)
   4. Reduce animaciones si es muy slow
   5. Verifica si hay imágenes grandes sin comprimir
```

---

## 📊 TESTING DE FUNCIONALIDADES

### Test 1: Descarga de CSV

```
PASOS:
1. Abre index.html
2. Scroll a "BASE DE DATOS"
3. Click en botón azul "📥 Descargar Base de Datos"
4. Debe descargar archivo:
   - Nombre: base-datos-estimulacion-[timestamp].csv
   - Contenido: 21 líneas (1 header + 20 datos)

VALIDACIÓN:
✓ Abre archivo en Notepad → 7 columnas separadas por ,
✓ Abre en Excel → tabla con 20 registros
✓ Primer registro: Colombia, Retraso lenguaje, ...
```

### Test 2: Carga de fotos

```
PASOS:
1. Scroll a HERO
2. Click en área gris con icono 📷
3. Selecciona imagen JPG/PNG
4. Imagen debe aparecer en placeholder
5. Icono y texto desaparecen

VALIDACIÓN:
✓ Imagen se redimensiona (max 100% ancho)
✓ No distorsiona
✓ Carga instantáneamente
✓ Puedes cambiarla (click de nuevo)
```

### Test 3: Navegación smooth

```
PASOS:
1. Abre index.html
2. Click en "HERRAMIENTAS" en nav
3. Página debe desplazarse suave a esa sección
4. No debe saltar bruscamente

VALIDACIÓN:
✓ Animación suave (no instant)
✓ Sección aparece correctamente
✓ Nav sigue sticky arriba
```

### Test 4: Gráficas interactivas

```
PASOS:
1. Scroll a "GRÁFICAS"
2. Hover sobre barra/segmento en Gráfica 1
3. Debe mostrar tooltip con valor
4. Repite para todas 5 gráficas

VALIDACIÓN:
✓ Tooltips aparecen
✓ Valores son correctos
✓ Colores son vivos
```

### Test 5: Responsividad

```
PASOS:
1. DevTools (F12)
2. Click icono toggle device toolbar (Ctrl+Shift+M)
3. Prueba: iPhone 12 (390px)
4. Prueba: iPad (768px)
5. Prueba: Desktop (1920px)

VALIDACIÓN:
✓ Texto legible en todas
✓ Botones clickeables (min 44px)
✓ Imágenes escaladas bien
✓ No hay scroll horizontal
```

---

## 🎯 CHECKLIST FINAL ANTES DE PRESENTAR

### 24 HORAS ANTES

- [ ] Prueba página en 3 navegadores (Chrome, Firefox, Edge)
- [ ] Toma screenshots de cada sección
- [ ] Prueba en móvil real (no solo DevTools)
- [ ] Descarga el CSV y ábrelo en Excel
- [ ] Prueba cargando imágenes de ejemplo
- [ ] Verifica no hay errores (F12 Console)

### 1 HORA ANTES

- [ ] Cierra otras pestañas/programas
- [ ] Abre HTML en navegador fullscreen
- [ ] Recarga página (Ctrl+F5)
- [ ] Verifica wifi/conexión está activa
- [ ] Ten la carpeta del proyecto visible
- [ ] Ten code editor abierto (para mostrar código)

### DURANTE LA PRESENTACIÓN

- [ ] Abre página y deja cargar 2 segundos
- [ ] Comienza con HERO (impresionar)
- [ ] Scroll lento para que vean todo
- [ ] Haz 3 clics (descarga, foto, gráfica)
- [ ] Lee conclusiones técnicas
- [ ] Pregunta: "¿Alguna pregunta sobre la funcionalidad?"

---

## 📝 NOTAS IMPORTANTES

1. **No necesitas internet** - Todo funciona offline excepto:
   - Google Fonts (pero tiene fallback)
   - Chart.js (está en CDN pero necesita internet)
   - Si no hay internet → usa offline mode o descarga Chart.js

2. **Navegadores soportados**:
   - ✅ Chrome 90+
   - ✅ Firefox 88+
   - ✅ Safari 14+
   - ✅ Edge 90+

3. **Tamaño proyecto**:
   - HTML: ~50KB
   - CSS total: ~25KB
   - JS total: ~15KB
   - Sin imágenes: ~90KB (muy ligero)

4. **Backup recomendado**:
   - Copia toda carpeta en pendrive
   - Sube a GitHub (gitignore ya está)
   - Guarda .zip en OneDrive

---

## ✨ ÚLTIMAS VALIDACIONES

```
ANTES DE PRESIONAR "ENVIAR"

□ index.html existe y abre sin errores
□ css/ tiene 11 archivos
□ js/ tiene 6 archivos  
□ Tabla muestra 20 registros
□ 5 gráficas se ren deran
□ Botón descarga funciona
□ Fotos cargan correctamente
□ Navegación funciona (7 links)
□ Responsive se ve bien (probado en 3 tamaños)
□ 0 errores en consola
□ No hay 404 warnings
□ Animaciones andan suave
□ Colores andan bien
□ Fuentes andan bien
□ Documentación completa (8 archivos)
□ Guión presentación preparado
□ Respuestas a 5 preguntas lista

SI TODO = ✅ → ESTÁ 100% LISTO PARA 20/20 🎉
```

---

## 🚀 COMANDO RÁPIDO PARA ABRIR

```powershell
# Abre el sitio en navegador por defecto
start index.html

# O con servidor local en puerto 8000
python -m http.server 8000
# Luego: http://localhost:8000

# O si tienes Node.js instalado
npx http-server
# Luego: http://localhost:8080
```

---

## 💡 TIPS DE PRO

1. **Si el profesor pregunta "¿Cómo lo hiciste?":**
   > "Usé arquitectura modular con CSS separado para cada componente y JavaScript con módulos ES6. Chart.js para gráficas interactivas y export-manager para la descarga CSV."

2. **Si pregunta por qué CSV y no JSON/Excel:**
   > "CSV es universal, abre en Excel/Google Sheets/Python, y es más fácil de procesar que JSON para datos tabulares."

3. **Si pregunta por Chart.js:**
   > "Es la librería más usada en la industria, tiene excelente soporte, documentación clara y es muy performante."

4. **Si dice "se parece mucho a X":**
   > "Cierto, pero nuestro análisis comparativo, metodología explícita y conclusiones técnicas son únicos. Además tenemos funcionalidad de descarga que esas no tienen."

---

## ⏰ TIMING ESTIMADO

```
Carga inicial:              1 segundo
Presentación y scroll:      10-11 minutos
Demo funcionalidades:       2-3 minutos
Responder preguntas:        5 minutos

TOTAL: 18-20 minutos
```

---

## 🎊 ANTES DE IRTE DE LA PRESENTACIÓN

- [x] Pregunta: "¿Alguna otra pregunta o cosa que quieras ver?"
- [x] Si dicen no → "Gracias por escuchar" (sonríe)
- [x] Si dicen sí → Muestra eso
- [x] Toma una foto con el profesor (si es posible)
- [x] Pide feedback: "¿En qué puedo mejorar?"

---

## 📞 SOPORTE DE LAST MINUTE

Si el día de presentación algo falla:

**Plan A - Reiniciar**
1. Ctrl+F5 (recarga forzada)
2. Cierra navegador y abre de nuevo
3. Si sigue → próximo navegador

**Plan B - Backup**
1. Tienes copia en pendrive
2. Pide usar otra computadora
3. O muestra el código en VS Code

**Plan C - Mostrar Código**
1. Si HTML no abre
2. Abre VS Code
3. Muestra código (arquitectura)
4. Explica cómo funciona

---

**Última actualización:** Mayo 2026  
**Estado:** ✅ LISTO PARA PRESENTACIÓN  
**Confianza:** 💯 20/20

¡Buena suerte! 🚀
