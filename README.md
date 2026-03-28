🚀 Rick and Morty App

Aplicación web desarrollada con Vite + React inspirada en el universo de Rick and Morty, enfocada en ofrecer una experiencia interactiva, moderna y funcional más allá de un simple consumo de API.

El proyecto implementa una arquitectura basada en Atomic Design, lo que permite una organización clara del código, reutilización de componentes y facilidad de escalado. La aplicación consume una API pública para obtener información de los personajes y la combina con distintas funcionalidades que mejoran la experiencia del usuario.

Entre sus principales características se encuentran la visualización de personajes mediante tarjetas dinámicas, un juego de memoria interactivo, paginación segura para la navegación de contenidos y un sistema de inicio de sesión demostrativo que simula la autenticación y el acceso a rutas protegidas.

El diseño de la interfaz está inspirado en un estilo limpio y moderno tipo iOS, priorizando la usabilidad, la claridad visual y una navegación fluida. Este proyecto tiene como objetivo demostrar habilidades en desarrollo frontend, manejo de estados, consumo de APIs, organización de proyectos y buenas prácticas de desarrollo.

src
├── atoms
│   ├── Badge
│   └── Button
├── context
├── hooks
├── molecules
│   ├── CharacterCard
│   ├── GameCard
│   ├── NavBar
│   └── SearchBar
├── organisms
│   ├── CharacterGrid
│   ├── GameBoard
│   └── LoginForm
├── pages
│   ├── Characters
│   ├── Game
│   ├── Home
│   ├── Login
│   └── NotFound
├── routes
├── services
├── styles
│   ├── atoms
│   ├── base
│   ├── molecules
│   ├── organisms
│   ├── pages
│   └── templates
└── templates
    ├── AuthLayout
    └── MainLayout