# User Stories — HTML & CSS

![HTML](https://img.shields.io/badge/HTML-5-orange?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-blue?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Completed-brightgreen)

> Also available in [English](README.md)

---

Portafolio personal desarrollado a lo largo de tres semanas como parte de un taller de desarrollo web. Cada semana construye sobre la anterior, agregando progresivamente estructura, diseño visual, responsividad e interactividad.

---

## Tabla de Contenidos

- [Estructura del Proyecto](#estructura-del-proyecto)
- [Semana a Semana](#semana-a-semana)
- [Cómo Ejecutar](#cómo-ejecutar)

---

## Estructura del Proyecto

```
User_Stories_Html_CSS/
├── Week_One/        # Estructura HTML base
├── Week_Two/        # Diseño visual con CSS
├── Week_three/      # Layout responsivo + JavaScript
└── README.es.md
```

Cada carpeta semanal contiene las mismas dos páginas (`index.html` y `pets.html`) junto con sus assets estáticos, mostrando la evolución del proyecto en cada etapa.

---

## Semana a Semana

### Semana 1 — Estructura HTML

La base del portafolio. HTML semántico puro sin estilos aplicados. Se enfoca en estructurar correctamente el contenido: header de navegación, sección about me, lista de proyectos, formulario de contacto y una página separada de galería de mascotas.

**Conceptos clave:** etiquetas semánticas, estructura del documento, formularios, enlaces internos.

---

### Semana 2 — CSS y Diseño Visual

Se aplican estilos sobre la estructura de la semana 1. Aquí se define la identidad visual: tema oscuro, color de acento púrpura, propiedades CSS personalizadas, Flexbox para el layout y CSS Grid para la grilla de proyectos y la galería de mascotas.

**Conceptos clave:** variables CSS en `:root`, Flexbox, CSS Grid, transiciones hover, header fijo con desenfoque de fondo, scrollbar personalizado.

---

### Semana 3 — Diseño Responsivo y JavaScript

El sitio de la semana 2 se vuelve completamente responsivo y cobra vida con JavaScript. Los media queries gestionan los cambios de layout según el tamaño de pantalla, y un archivo `script.js` agrega el primer nivel de interactividad.

**Conceptos clave:** media queries (móvil / tablet / escritorio), unidades relativas (`rem`), menú hamburguesa, banner de bienvenida, botón toggle, confirmación del formulario, CSS minificado (`style.min.css`).

#### Breakpoints

| Breakpoint | Layout |
|---|---|
| Escritorio (> 1024px) | Grilla de 3 columnas, galería en mosaico |
| Tablet (≤ 1024px) | Grilla de 2 columnas, galería de 3 columnas |
| Móvil (≤ 768px) | Layout de 1 columna, nav hamburguesa, footer apilado |
| Móvil pequeño (≤ 480px) | Fuentes reducidas, galería de 1 columna |

#### Interacciones JavaScript

- **Banner de bienvenida** — se muestra al cargar, se cierra con un botón.
- **Menú hamburguesa** — muestra u oculta el nav en móviles, se cierra al hacer clic en un enlace.
- **Botón toggle info** — muestra u oculta un párrafo extra en la sección about.
- **Formulario de contacto** — muestra un mensaje de confirmación verde por 4 segundos al enviar.

---

## Cómo Ejecutar

No requiere herramientas de build ni dependencias. Abre cualquier `index.html` directamente en el navegador.

```bash
# Clona el repositorio
git clone https://github.com/Zerik-Official/User_Stories_Html_CSS
cd User_Stories_Html_CSS

# Abrir una semana específica
open Week_three/index.html        # macOS
start Week_three/index.html       # Windows
xdg-open Week_three/index.html    # Linux
```

O sirve el proyecto localmente con Python:

```bash
cd Week_three
python -m http.server 8000
# Visita http://localhost:8000
```
