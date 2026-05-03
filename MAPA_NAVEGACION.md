# 🗺️ MAPA INTERACTIVO DE LA PÁGINA

## 📱 NAVEGACIÓN RÁPIDA

```
Desde el menú superior puedes acceder a:

🌱 Logo                    → Vuelve al inicio
├─ Herramientas            → Sección 3
├─ Prompts                 → Sección 5
├─ Fuentes                 → Sección 6
├─ Base de datos           → Sección 7
├─ Visualizaciones         → Sección 8
├─ Análisis                → Sección 9
└─ Reflexión               → Sección 12
```

---

## 🎯 RUTA COMPLETA POR SECCIONES

### 🎬 **SECCIÓN 0: HERO** (Inicio)
```
Contenido:
  • Portada con animación
  • Título: "Diseño de Prompts y Análisis Visual de Datos"
  • Subtítulo contextualizado
  • 4 chips descriptivos
  • Card de autor

Interacción:
  • Scroll down para continuar
  • Navegación fija en top

💾 Archivos:
  - css/variables.css
  - css/hero.css
  - css/animations.css
```

---

### 🔴 **SECCIÓN 1: PROBLEMÁTICA**
```
ID: #problematica

Contenido:
  4 cards de problemática:
  1. El problema central
     → Falta de estimulación en contextos vulnerables
  
  2. Barreras familiares
     → Jornadas extensas, bajo educativo, falta de info
  
  3. Brecha tecnológica
     → Pocas apps accesibles para bajos recursos
  
  4. Necesidad de solución
     → Urgencia de desarrollar alternativas

Estilo:
  • Fondo blanco (--bg-light)
  • Cards con acento de color (mint, peach, yellow, lavender)

💾 Archivos:
  - css/components.css (cards)
  - css/base.css (layout)
```

---

### 🛠️ **SECCIÓN 2: HERRAMIENTAS**
```
ID: #herramientas
Nombre en nav: "Herramientas"

Contenido:
  • Foto placeholder 2 (para logos de herramientas)
  
  6 Tool Cards:
  1. 🤖 Claude (Anthropic) - IA principal
  2. 📊 Chart.js - Gráficas
  3. 🎨 HTML+CSS+JS - Desarrollo
  4. 📁 Microsoft Excel - Base de datos
  5. 🔍 Google Scholar - Validación
  6. 🌐 UNICEF/BID - Fuentes

Estilo:
  • Fondo mint soft (gradiente)
  • Grid responsive

💾 Archivos:
  - css/components.css (tool-card)
  - css/responsive.css (grid)
```

---

### 📋 **SECCIÓN 3: METODOLOGÍA** ⭐ NUEVO
```
Sin ID (navegación manual)

Contenido:
  3 cards de metodología:
  
  1️⃣ Diseño de prompts
     → Prompts estratégicos y estructurados
  
  2️⃣ Generación y validación de datos
     → Base de datos simulada pero coherente
  
  3️⃣ Análisis y visualización
     → Gráficas para identificar patrones

Estilo:
  • Fondo blanco
  • Cards numeradas (1️⃣ 2️⃣ 3️⃣)
  • Descripción científica

💾 Archivos:
  - css/components.css (card)
  - css/backgrounds.css (bg-light)
```

---

### 💬 **SECCIÓN 4: PROMPTS** ⭐ MEJORADA
```
ID: #prompts
Nombre en nav: "Prompts"

Contenido:
  3 Bloques de Prompt (cada uno contiene):
  
  • Número de prompt (badge)
  • Título descriptivo
  • Prompt completo (en caja gris itálica)
  • Respuesta detallada
  • ✨ JUSTIFICACIÓN DEL PROMPT (NUEVO)
  
  PROMPT 1: Base de datos
  ├─ Solicita: 20+ registros, 7 columnas, contexto LatAm
  └─ Justificación: Restricciones aseguran datos útiles
  
  PROMPT 2: Análisis de impacto
  ├─ Solicita: Análisis multidimensional
  └─ Justificación: Facilita pensamiento crítico
  
  PROMPT 3: Soluciones tecnológicas
  ├─ Solicita: 4 categorías, detalles exhaustivos
  └─ Justificación: Genera respuestas complejas

Estilo:
  • Fondo blanco
  • Border left colorido (mint, peach, yellow)
  • Prompt en caja cream

💾 Archivos:
  - css/components.css (prompt-block)
  - index.html (justificaciones agregadas)
```

---

### 📸 **FOTO SECTION 1** (Entre Problemática y Herramientas)
```
Placeholder para:
  Imagen de portada
  → Niños jugando, educación infantil
  
Click para cargar

💾 Archivos:
  - css/components.css (photo-placeholder)
  - js/image-loader.js
```

---

### 📸 **FOTO SECTION 2** (En Herramientas)
```
Placeholder para:
  Logos de herramientas
  → Claude, Chart.js, Excel, etc
  
Aspect ratio: 16/5

💾 Archivos:
  - js/image-loader.js
```

---

### 📸 **FOTO SECTION 3** (En Prompts)
```
Placeholder para:
  Screenshot de IA respondiendo
  → Captura de Claude respondiendo tus prompts
  
Aspect ratio: 16/6

💾 Archivos:
  - js/image-loader.js
```

---

### 📚 **SECCIÓN 5: FUENTES** 
```
ID: #fuentes
Nombre en nav: "Fuentes"

Contenido:
  Lista de 6 fuentes validadas:
  
  • UNICEF (Fondo Naciones Unidas)
    └─ Estudios sobre primera infancia en LatAm
  
  • BID (Banco Interamericano Desarrollo)
    └─ Investigación en tecnología educativa
  
  • OPS/OMS (Org Panamericana Salud)
    └─ Datos sobre desarrollo infantil
  
  • ICBF (Instituto Colombiano Bienestar)
    └─ Programas "Cero a Siempre"
  
  • Google Scholar (Literatura académica)
    └─ Artículos revisados por pares
  
  • Banco Mundial (Education Global Practice)
    └─ Datos sobre brechas educativas

Estilo:
  • Fondo mint soft
  • Cada fuente con dot de color
  • Lista con descripción

💾 Archivos:
  - css/components.css (sources-list)
  - css/backgrounds.css (bg-mint-soft)
```

---

### 📊 **SECCIÓN 6: BASE DE DATOS**
```
ID: #datos
Nombre en nav: "Base de datos"

Contenido:
  
  📋 Tabla con:
  • 20 registros (filas)
  • 7 columnas: 
    # | País | Problema | Causa | Familia | Nivel | Solución
  
  • Badges de nivel socioeconómico
    ├─ Muy bajo (peach)
    ├─ Bajo (yellow)
    └─ Medio-bajo (mint)
  
  • ⭐ BOTÓN DESCARGA (NUEVO)
    └─ ⬇️ Descargar base de datos (CSV)
       └─ Descarga archivo: base-datos-estimulacion-temprana.csv

Estilo:
  • Tabla con header gradiente
  • Rows con hover effect
  • Tabla responsive (scroll en mobile)

💾 Archivos:
  - css/tables.css
  - js/table-manager.js (pobla tabla)
  - js/export-manager.js (descarga CSV)
```

---

### 📸 **FOTO SECTION 4** (En Base de Datos)
```
Placeholder para:
  Screenshot de Excel
  → Tu base de datos en Excel
  
Aspect ratio: 16/6

💾 Archivos:
  - js/image-loader.js
```

---

### 📈 **SECCIÓN 7: GRÁFICAS** 
```
ID: #graficas
Nombre en nav: "Visualizaciones"

Contenido:
  
  5 Gráficas interactivas (Chart.js):
  
  1️⃣ PROBLEMAS MÁS FRECUENTES (BARRAS)
     • Lenguaje (30%)
     • Emocional (20%)
     • Motor (17%)
     • Atención (17%)
     • Socialización (10%)
     • Exploración (7%)
     → Análisis: "Lenguaje es prioritario"
  
  2️⃣ CAUSAS PRINCIPALES (DONA)
     • Factores familiares (50%)
     • Socioeconómicos (25%)
     • Educativos (15%)
     • Territoriales (10%)
     → Análisis: "Familia es la clave"
  
  3️⃣ TIPOS DE SOLUCIÓN (BARRAS HORIZONTAL)
     • App móvil (40%)
     • Audio (25%)
     • Plataforma web (18%)
     • Chatbot WhatsApp (12%)
     • Juegos (5%)
     → Análisis: "App móvil + audio es apuesta mayor"
  
  4️⃣ NIVEL SOCIOECONÓMICO (PIE)
     • Muy bajo (60%)
     • Bajo (32%)
     • Medio-bajo (8%)
     → Análisis: "Solución debe ser gratuita/offline"
  
  5️⃣ CRECIMIENTO 2018-2024 (LÍNEA)
     • Línea creciente: 4→7→14→22→28→33→38
     • Salto post-pandemia 2020-2021
     → Análisis: "Demanda creciente"

Estilo:
  • Fondo mint soft (gradiente)
  • Chart cards con sombra
  • Análisis en caja cream con border

💾 Archivos:
  - css/charts.css
  - js/chart-manager.js (genera gráficas)
```

---

### 📸 **FOTO SECTION 5** (En Gráficas)
```
Placeholder para:
  Screenshots de Excel/PowerBI
  → Gráficas hechas en Excel (opcional)
  
Aspect ratio: 16/5

💾 Archivos:
  - js/image-loader.js
```

---

### 🔍 **SECCIÓN 8: ANÁLISIS VISUAL**
```
ID: #analisis

Contenido:
  4 Hallazgos clave (cards):
  
  1. Hallazgo 1 - Lenguaje como prioridad
     ├─ Data: Retraso en lenguaje = 30%
     └─ Conclusión: App debe tener módulo de lenguaje
  
  2. Hallazgo 2 - Factor familiar
     ├─ Data: Factores familiares = 50% causas
     └─ Conclusión: Solución debe incluir cuidadores
  
  3. Hallazgo 3 - App móvil viable
     ├─ Data: Apps móviles = 40% de soluciones
     └─ Conclusión: Propuesta debe ser app
  
  4. Hallazgo 4 - Crecimiento post-pandemia
     ├─ Data: +180% adopción 2020-2024
     └─ Conclusión: Mercado existe y crece

Estilo:
  • Fondo blanco
  • Cards con accents coloreados
  • Texto descriptivo

💾 Archivos:
  - css/components.css (card)
```

---

### ⭐ **SECCIÓN 9: ANÁLISIS COMPARATIVO** ⭐ NUEVO
```
Sin ID (navegación manual)

Contenido:
  
  2 COLUMNAS:
  
  LEFT: SITUACIÓN ACTUAL (PROBLEMA) 🔴
  ├─ Acceso limitado
  ├─ Barreras familiares
  ├─ Brecha tecnológica
  └─ Impacto negativo
  
  RIGHT: SOLUCIÓN PROPUESTA (IMPACTO) 🟢
  ├─ Apps móviles offline
  ├─ Empoderamiento familiar
  ├─ Enfoque multicanal
  └─ Resultado esperado
  
  + INDICADORES DE VIABILIDAD (3 boxes):
  └─ 87% adopción | +180% crecimiento | +45% mejora

Estilo:
  • Fondo mint soft
  • Cards peach (problema) vs mint (solución)
  • Indicadores en boxes coloridos

💾 Archivos:
  - css/components.css
  - css/backgrounds.css
```

---

### 💡 **SECCIÓN 10: SOLUCIONES PROPUESTAS**
```
Sin ID (navegación manual)

Contenido:
  6 Soluciones tecnológicas (grid c3):
  
  1. 📱 App móvil offline
  2. 🎧 Recursos de audio
  3. 🖥️ Plataforma web
  4. 💬 Chatbot WhatsApp
  5. 🎮 Juegos interactivos
  6. 👥 Comunidad digital

Estilo:
  • Fondo gradiente (mint-peach)
  • Cards con emojis
  • Grid 3 columnas

💾 Archivos:
  - css/components.css (cards-grid c3)
```

---

### 🧠 **SECCIÓN 11: REFLEXIÓN**
```
ID: #reflexion
Nombre en nav: "Reflexión"

Contenido:
  
  BLOQUE REFLEXIVO:
  • Párrafo introductorio
  • Explicación detallada de cada prompt (4 párrafos)
  • Conclusión: "IA es poderoso aliado"
  
  4 CONCLUSIÓN CARDS:
  ├─ Los prompts bien diseñados generan info útil
  ├─ Datos visualizados revelan patrones
  ├─ Integración IA-datos-propuesta fortalece
  └─ Tecnología reduce brechas cuando es accesible

Estilo:
  • Fondo blanco
  • Bloque reflexivo con comillas decorativas
  • Concl-cards con emojis

💾 Archivos:
  - css/components.css (reflection-block, concl-grid)
```

---

### 🔬 **SECCIÓN 12: CONCLUSIONES TÉCNICAS** ⭐ NUEVO
```
Sin ID (navegación manual)

Contenido:
  
  BLOQUE TÉCNICO (con border left mint):
  
  Título: "Integración de IA, datos y tecnología"
  
  3 Párrafos:
  1. Uso de IA para estructurar información
  2. Visualización facilita identificación de patrones
  3. Integración demuestra soluciones viables
  
  VALIDACIÓN (ul):
  ✅ Datos coherentes con realidad
  ✅ Soluciones respaldadas por institutos
  ✅ Patrones validados académicamente
  ✅ Enfoque multicanal comprobado

Estilo:
  • Fondo blanco
  • Caja con border left mint
  • Lista de checkmarks

💾 Archivos:
  - css/components.css
  - css/backgrounds.css
```

---

### 🦶 **SECCIÓN 13: FOOTER**
```
Contenido:
  • Autor: Leidy González Montenegro
  • Programa: SABER CONOCER (KNOW-IT) · 1565 · 24 · 2025
  • Descripción del proyecto
  • Herramientas utilizadas

Estilo:
  • Fondo oscuro (#2D2D2D)
  • Texto gris claro
  • Centrado

💾 Archivos:
  - css/footer.css
```

---

## 🎮 INTERACTIVIDAD

### 📸 Carga de fotos
```
5 placeholders para fotos:
1. Portada (hero)
2. Herramientas (logos)
3. IA respondiendo (screenshot)
4. Excel (base de datos)
5. Gráficas (Excel/PowerBI)

Cómo funciona:
Click en placeholder → File input → FileReader API → Base64

💾 Archivos:
  - js/image-loader.js
  - css/components.css (photo-placeholder)
```

### 📊 Gráficas interactivas
```
5 gráficas Chart.js:
├─ Hover: muestra valores exactos
├─ Legend: clickeable para toggle series
├─ Responsive: se ajusta a pantalla
└─ Colores: integrados desde config.js

💾 Archivos:
  - js/chart-manager.js
  - Chart.js CDN
```

### 💾 Descarga de datos
```
Botón en Base de Datos:
├─ Click → Genera CSV
├─ Formato: Comma Separated Values
├─ Filename: base-datos-estimulacion-temprana.csv
└─ Descarga automática

💾 Archivos:
  - js/export-manager.js
  - index.html (botón)
```

### ⚓ Navegación
```
Menu superior:
├─ Click en link → Scroll suave a sección
├─ URLs ancla: #herramientas, #prompts, #datos, etc
└─ Logo → scroll top

CSS: scroll-behavior: smooth
```

---

## 📱 RESPONSIVE DESIGN

```
Desktop (960px+)
├─ Grid 2-3 columnas
├─ Cards grandes
└─ Tabla con scroll

Tablet (768px)
├─ Grid 2 columnas
├─ Cards medianas
└─ Tabla responsiva

Mobile (480px)
├─ Grid 1 columna
├─ Cards pequeñas
├─ Menú compacto
└─ Tabla horizontal scroll

Breakpoints en:
  - css/responsive.css
```

---

## 🎨 FLUJO VISUAL

```
ENTRADA
   ↓
[HERO] Impacto inicial
   ↓
[PROBLEMÁTICA] Contextualización
   ↓
[HERRAMIENTAS] Presentación de toolkit
   ↓
[METODOLOGÍA] Explicación del proceso
   ↓
[PROMPTS] Mostrar técnica (con justificación)
   ↓
[FUENTES] Validación académica
   ↓
[BASE DE DATOS] Datos concretos
   ↓
[GRÁFICAS] Visualización de patrones
   ↓
[ANÁLISIS] Interpretación de datos
   ↓
[ANÁLISIS COMPARATIVO] Antes vs Después
   ↓
[SOLUCIONES] Propuestas prácticas
   ↓
[REFLEXIÓN] Pensamiento humanístico
   ↓
[CONCLUSIONES TÉCNICAS] Pensamiento ingenieril
   ↓
SALIDA
```

---

## 📊 INFORMACIÓN CLAVE

| Elemento | Valor | Ubicación |
|----------|-------|-----------|
| Títulos | 14 secciones | index.html |
| Cards | 31 diferentes | css/components.css |
| Gráficas | 5 interactivas | js/chart-manager.js |
| Datos tabla | 20 registros | js/config.js |
| Fotos placeholders | 5 | index.html |
| Archivo CSS | 11 módulos | css/ |
| Archivo JS | 6 módulos | js/ |
| Líneas HTML | ~1200 | index.html |
| Líneas CSS | ~2000+ | css/ |
| Líneas JS | ~500+ | js/ |

---

## ✨ EXPERIENCIA USUARIO

```
ENTRADA:
  1. Carga página
  2. Ve animación fade-up en hero
  3. Lee tagline principal

EXPLORACIÓN:
  4. Scroll down (smooth)
  5. Lee problemática
  6. Ve herramientas
  7. Lee metodología ⭐
  8. Descubre justificación de prompts ⭐
  9. Explora base de datos

INTERACCIÓN:
  10. Carga foto (opcional)
  11. Descarga CSV (⭐ nuevo)
  12. Interactúa con gráficas
  13. Lee análisis

COMPRENSIÓN:
  14. Ve análisis comparativo ⭐
  15. Lee conclusiones técnicas ⭐
  16. Reflexiona

SALIDA:
  17. Impresionado
  18. Listo para presentación
```

---

**Mapa creado: Mayo 2026**
**Proyecto**: SABER CONOCER (KNOW-IT) 1565
