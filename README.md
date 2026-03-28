# 🧬 Rick & Morty Universe

> *"Wubba Lubba Dub Dub"* — Rick Sanchez, C-137

Una aplicación web construida con **React + Vite** que consume la [Rick and Morty API](https://rickandmortyapi.com/), implementa autenticación con rutas protegidas, y cuenta con un juego de memoria interdimensional. Todo organizado bajo la metodología **Atomic Design** con CSS modular por capas.

---

## 🌀 Demo rápida

```
Usuario: rick          → Contraseña: wubbalubbadubdub
Usuario: morty         → Contraseña: morty123
Usuario: admin         → Contraseña: admin
```

---

## ✨ Características

| Característica | Descripción |
|---|---|
| 🔐 **Autenticación** | Login con validación, protección de rutas y sesión persistente |
| 🛡️ **Rutas protegidas** | `ProtectedRoute` y `PublicOnlyRoute` con redirección automática |
| 👽 **Catálogo de personajes** | Búsqueda en tiempo real, filtros por estado y paginación |
| 🎮 **Juego de memoria** | 3 niveles de dificultad, flip 3D, timer, contador de movimientos y mejor puntaje |
| 🧬 **Atomic Design** | Componentes organizados en átomos → moléculas → organismos → templates → páginas |
| 🎨 **CSS modular** | Un archivo CSS por cada componente, separado por capa atómica |
| 📱 **Responsive** | Adaptado para desktop, tablet y móvil |
| ♿ **Accesibilidad** | Semántica HTML, roles ARIA y navegación por teclado |

---

## 🚀 Instalación y uso

### Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior

### Pasos

```bash
# 1. Descomprime el proyecto
unzip rickmorty-app.zip
cd rickmorty

# 2. Instala dependencias
npm install

# 3. Arranca el servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Scripts disponibles

```bash
npm run dev       # Servidor de desarrollo con hot reload
npm run build     # Build de producción en /dist
npm run preview   # Preview del build de producción
```

---

## 🏗️ Arquitectura — Atomic Design

```
src/
│
├── 🔵 atoms/                    # Bloques de construcción básicos, sin estado propio
│   ├── Button/                  # 5 variantes: portal, acid, plasma, ghost, cosmic
│   ├── Badge/                   # Estado del personaje con dot animado
│   ├── Input/                   # Campo de texto con label, ícono y mensaje de error
│   ├── Spinner/                 # Loader con animación de portal
│   └── Card/                   # Contenedor base con glassmorphism
│
├── 🟡 molecules/                # Combinaciones de átomos con una función específica
│   ├── NavBar/                  # Barra de navegación con links activos y logout
│   ├── CharacterCard/           # Tarjeta de personaje con imagen, badge y datos
│   ├── SearchBar/               # Input de búsqueda + FilterChips por estado
│   └── GameCard/                # Tarjeta 3D con efecto flip para el juego
│
├── 🟠 organisms/                # Secciones funcionales complejas y autónomas
│   ├── CharacterGrid/           # Grid responsivo con paginación
│   ├── GameBoard/               # Motor completo del juego de memoria
│   └── LoginForm/               # Formulario con validación y usuarios demo
│
├── 🟣 templates/                # Layouts de página que definen la estructura visual
│   ├── MainLayout/              # Navbar + fondo estelar animado + slot de contenido
│   └── AuthLayout/              # Portal giratorio + card centrada
│
├── 🔴 pages/                    # Vistas concretas asignadas a rutas
│   ├── Home/                    # Hero, stats de la API y personajes destacados
│   ├── Characters/              # Catálogo completo con búsqueda y filtros
│   ├── Game/                    # Juego de memoria interdimensional
│   ├── Login/                   # Página de autenticación
│   └── NotFound/                # 404 con animación glitch
│
├── 🎨 styles/                   # CSS separado por capa atómica
│   ├── base/
│   │   ├── variables.css        # Design tokens: colores, fuentes, espaciado, sombras
│   │   └── reset.css            # Reset global + keyframes de animación
│   ├── atoms/                   # Button.css, Badge.css, Input.css, Spinner.css, Card.css
│   ├── molecules/               # CharacterCard.css, NavBar.css, SearchBar.css, GameCard.css
│   ├── organisms/               # CharacterGrid.css, GameBoard.css, LoginForm.css
│   ├── templates/               # MainLayout.css, AuthLayout.css
│   ├── pages/                   # Home.css, Characters.css, Game.css, Login.css, NotFound.css
│   └── index.css                # Entry point que importa todos los CSS en orden
│
├── 🔌 context/
│   └── AuthContext.jsx          # Estado global de autenticación con React Context
│
├── 🪝 hooks/
│   └── useCharacters.js         # Hook con AbortController y debounce integrado
│
├── 🌐 services/
│   └── rickmortyApi.js          # Capa de acceso a la Rick and Morty API
│
└── 🛡️ routes/
    └── ProtectedRoute.jsx       # HOC para protección y redirección de rutas
```

---

## 🎮 Juego de Memoria

El juego consume personajes reales de la API y los presenta en un tablero de cartas con flip 3D.

### Cómo se juega

1. Haz clic en una carta para voltearla y ver el personaje
2. Voltea una segunda carta — si coinciden, ¡par encontrado! 🎉
3. Si no coinciden, las cartas se cierran automáticamente
4. El objetivo es encontrar todos los pares en el menor tiempo y movimientos posibles

### Niveles de dificultad

| Nivel | Pares | Cuadrícula |
|---|---|---|
| 🟢 **Fácil** | 6 pares (12 cartas) | 4 × 3 |
| 🟡 **Medio** | 10 pares (20 cartas) | 5 × 4 |
| 🔴 **Difícil** | 12 pares (24 cartas) | 6 × 4 |

### Sistema de puntuación

- ⏱️ **Tiempo** — medido desde el primer clic
- 🔄 **Movimientos** — cada par de cartas volteadas cuenta como 1 movimiento
- 🏆 **Mejor puntaje** — guardado por nivel en `sessionStorage`

---

## 🔐 Sistema de Autenticación

La autenticación está implementada con **React Context** y `sessionStorage`. No requiere backend.

### Flujo de autenticación

```
Usuario no autenticado
        │
        ▼
  Intenta acceder a ruta protegida (/, /characters, /game)
        │
        ▼
  ProtectedRoute detecta que no hay sesión
        │
        ▼
  Redirige a /login con { state: { from: <ruta original> } }
        │
        ▼
  Usuario ingresa credenciales válidas
        │
        ▼
  AuthContext guarda usuario en sessionStorage
        │
        ▼
  Redirige de vuelta a la ruta original solicitada
```

### Rutas de la aplicación

| Ruta | Protección | Componente |
|---|---|---|
| `/login` | Solo para no autenticados | `Login` |
| `/` | 🔒 Requiere login | `Home` |
| `/characters` | 🔒 Requiere login | `Characters` |
| `/game` | 🔒 Requiere login | `Game` |
| `*` | Pública | `NotFound` |

---

## 🎨 Design System

### Paleta de colores

| Variable | Color | Uso |
|---|---|---|
| `--color-portal` | `#00ff88` | Acción principal, elementos activos |
| `--color-acid` | `#c6ff00` | Acción secundaria, juego |
| `--color-plasma` | `#ff6b35` | Peligro, errores, muerte |
| `--color-cosmic` | `#a855f7` | Decorativo, variante alternativa |
| `--color-space` | `#020b18` | Fondo base |

### Tipografía

| Fuente | Uso |
|---|---|
| **Orbitron** | Títulos, etiquetas, botones, navegación |
| **Rajdhani** | Cuerpo de texto, descripciones |

### Tokens de diseño

Todos los valores reutilizables están definidos como **CSS Custom Properties** en `styles/base/variables.css`:

```css
--shadow-portal: 0 0 20px #00ff88, 0 0 60px rgba(0, 255, 136, 0.3);
--transition-spring: 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
--radius-lg: 16px;
```

---

## 🌐 API utilizada

Este proyecto consume la [Rick and Morty API](https://rickandmortyapi.com/) — una API REST pública y gratuita.

### Endpoints utilizados

```
GET https://rickandmortyapi.com/api/character
    ?page=1&name=rick&status=alive     → Lista paginada con filtros

GET https://rickandmortyapi.com/api/character/1,2,3,4
                                       → Múltiples personajes por ID (para el juego)
```

### Capa de servicio

```javascript
// src/services/rickmortyApi.js
getCharacters({ page, name, status })  // Lista con filtros y paginación
getCharacter(id)                       // Personaje individual
getMultipleCharacters(ids[])           // Varios personajes (juego de memoria)
getApiInfo()                           // Estadísticas globales (total, páginas)
```

---

## 🛠️ Stack tecnológico

| Tecnología | Versión | Rol |
|---|---|---|
| [React](https://react.dev/) | 18 | UI y gestión de estado |
| [React Router DOM](https://reactrouter.com/) | 6 | Enrutamiento SPA y rutas protegidas |
| [Vite](https://vitejs.dev/) | 5 | Bundler y servidor de desarrollo |
| CSS Modules (custom) | — | Estilos por capa atómica |
| Rick & Morty API | v3 | Fuente de datos |

---

## 📁 Archivos clave

| Archivo | Propósito |
|---|---|
| `src/styles/base/variables.css` | Design tokens globales |
| `src/context/AuthContext.jsx` | Estado de autenticación |
| `src/routes/ProtectedRoute.jsx` | Lógica de protección de rutas |
| `src/services/rickmortyApi.js` | Todas las llamadas a la API |
| `src/hooks/useCharacters.js` | Hook con debounce y AbortController |
| `src/organisms/GameBoard/GameBoard.jsx` | Motor completo del juego |
| `src/styles/index.css` | Entry point de estilos (importa todo en orden) |

---

## 🔭 Posibles mejoras futuras

- [ ] Página de detalle de personaje con episodios
- [ ] Sección de locaciones y episodios
- [ ] Modo oscuro / claro con `prefers-color-scheme`
- [ ] Animaciones de entrada con Framer Motion
- [ ] Tests unitarios con Vitest + Testing Library
- [ ] Autenticación real con JWT y backend
- [ ] PWA con Service Worker para uso offline
- [ ] Internacionalización (i18n) con react-intl

---

## 👨‍💻 Créditos

- Datos por [Rick and Morty API](https://rickandmortyapi.com/) — Axel Fuhrmann
- Fuentes por [Google Fonts](https://fonts.google.com/) — Orbitron & Rajdhani
- Personajes de *Rick and Morty* — Adult Swim / Dan Harmon & Justin Roiland

---

<div align="center">

**Hecho con 🧬 y mucho portal verde**

*"To live is to risk it all, otherwise you're just an inert chunk of randomly assembled molecules drifting wherever the universe blows you."*
— Rick Sanchez

</div>