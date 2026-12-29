/*
 * Portafolio de @maxiusofmaximus — datos de los proyectos.
 * Fuente: API pública de GitHub (https://api.github.com/users/maxiusofmaximus/repos).
 * Instantánea: 28 de diciembre de 2026. Datos normalizados y descripciones en español.
 * Se expone en window.PORTFOLIO para que la página funcione también abriendo index.html en local.
 */
window.PORTFOLIO = {
  profile: {
    login: "maxiusofmaximus",
    url: "https://github.com/maxiusofmaximus",
    snapshot: "2026-12-28"
  },
  categories: [
    { id: "ia", name: "IA y agentes", color: "#a78bfa", icon: "spark" },
    { id: "juegos", name: "Videojuegos y motores", color: "#f472b6", icon: "gamepad" },
    { id: "seguridad", name: "Seguridad", color: "#fb923c", icon: "shield" },
    { id: "escritorio", name: "Escritorio y herramientas", color: "#38bdf8", icon: "window" },
    { id: "web", name: "Web, datos y gestión", color: "#34d399", icon: "globe" },
    { id: "academia", name: "Aprendizaje y academia", color: "#fbbf24", icon: "book" }
  ],
  projects: [
    /* ───────────── IA y agentes ───────────── */
    {
      name: "excubia",
      cat: "ia",
      lang: "Rust",
      desc: "Agente principal para el PC: trabaja en las carpetas que le concedes y se controla desde el escritorio o el móvil. Escritorio en Tauri 2 + React, núcleo en Rust, app móvil en Flutter y verificación formal de conversaciones y recordatorios.",
      created: "2026-12-12", pushed: "2026-12-28", stars: 0, featured: true, demo: null
    },
    {
      name: "atlas-os",
      cat: "ia",
      lang: "Rust",
      desc: "Sistema operativo de ingeniería de agentes (AEOS): shell de escritorio en un solo binario con Tauri 2, Rust y SvelteKit para orquestar enjambres de agentes de código, con HUD Mission Control, Kernel Bus, diario, perfiles, skills y host LSP.",
      created: "2026-07-20", pushed: "2026-11-23", stars: 0, featured: true, demo: null
    },
    {
      name: "Context7Max",
      cat: "ia",
      lang: "JavaScript",
      desc: "Alternativa propia y autoalojada a Context7: indexa documentación real de librerías y sirve ejemplos de código a agentes de IA con búsqueda híbrida (vectorial + full-text) sobre Supabase, Vercel y GitHub Actions.",
      created: "2026-09-06", pushed: "2026-10-02", stars: 0, demo: null
    },
    {
      name: "CopilotTrae",
      cat: "ia",
      lang: "Python",
      desc: "Agente de IA local para CLI, agnóstico de proveedor: flujo determinista de entrada → normalización → LLM → post-proceso → salida, con memoria a corto plazo y adaptadores intercambiables.",
      created: "2026-04-16", pushed: "2026-04-18", stars: 0, demo: null
    },
    {
      name: "Marketing-Copilot",
      cat: "ia",
      lang: "Python",
      desc: "Co-piloto de marketing para el hackathon CloudLabs de Talento Tech 2026: responde preguntas en lenguaje natural sobre el comportamiento de usuarios, con datos reales de Microsoft Clarity, interpretación con IA y gráficos.",
      created: "2026-03-27", pushed: "2026-03-27", stars: 0, demo: null
    },
    {
      name: "Marketing-Insights",
      cat: "ia",
      lang: "Python",
      desc: "Análisis de datos del reto de marketing: backend en FastAPI y frontend en Next.js que exploran grabaciones y métricas de usuario para convertirlas en información útil.",
      created: "2026-03-27", pushed: "2026-03-27", stars: 0, demo: null
    },

    /* ───────────── Videojuegos y motores ───────────── */
    {
      name: "aletheia-demo",
      cat: "juegos",
      lang: "HTML",
      desc: "Aletheia · Los veintidós caminos: RPG de mundo abierto en pixel art. Demo gratuita jugable en el navegador, con presentación para familias y docentes.",
      created: "2026-12-17", pushed: "2026-12-28", stars: 0, featured: true,
      demo: "https://maxiusofmaximus.github.io/aletheia-demo/", demoLabel: "Jugar demo"
    },
    {
      name: "ConsoleEngine",
      cat: "juegos",
      lang: "C#",
      desc: "Framework .NET 8 para crear juegos de terminal y CLI con sprites de pixel art, localización en Markdown, animación y contenido editable por el jugador. Publicado en NuGet (v0.5.0) y con integración continua.",
      created: "2026-05-26", pushed: "2026-11-23", stars: 0, featured: true,
      demo: "https://maxiusofmaximus.github.io/ConsoleEngine", demoLabel: "Documentación"
    },
    {
      name: "nexus-engine",
      cat: "juegos",
      lang: "JavaScript",
      desc: "Motor de juegos universal con IA integrada: arquitectura modular, sistema de palabras clave y soporte para Three.js, Babylon.js, Kaplay, Phaser y PixiJS.",
      created: "2025-11-01", pushed: "2026-11-23", stars: 0, demo: null
    },
    {
      name: "KaplayEngine",
      cat: "juegos",
      lang: "TypeScript",
      desc: "Plantilla de juego «Fall of Diablo» con Kaplay servida con Express: mapas generados por procedimientos, fondos y recarga automática con nodemon.",
      created: "2025-08-30", pushed: "2026-11-23", stars: 0, demo: null
    },
    {
      name: "nexus-website",
      cat: "juegos",
      lang: "HTML",
      desc: "Sitio oficial de NexusEngine: documentación, guías y ejemplos con diseño responsive y temas claro y oscuro.",
      created: "2025-11-01", pushed: "2025-11-01", stars: 0, demo: null
    },
    {
      name: "trono-2415-maximus-2026",
      cat: "juegos",
      lang: "JavaScript",
      desc: "TRONO 2415: Guardianes del Bien Mayor. Biblia narrativa, documento de diseño, plan de producción y sitio de presentación de un RPG sandbox de sigilo social y consecuencias para Maximus Entertainment 2026.",
      created: "2026-03-11", pushed: "2026-03-11", stars: 0, demo: null
    },
    {
      name: "Primer-Proyecto-Unity",
      cat: "juegos",
      lang: "C#",
      desc: "Primer proyecto de Unity en C#: el punto de partida de la etapa de desarrollo de videojuegos en 2022.",
      created: "2022-04-25", pushed: "2022-04-27", stars: 0, demo: null
    },
    {
      name: "First-project-Unity.",
      cat: "juegos",
      lang: null,
      desc: "Repositorio inicial del primer proyecto de Unity (2022); la versión con el contenido en C# quedó en Primer-Proyecto-Unity.",
      created: "2022-04-25", pushed: "2022-04-25", stars: 0, demo: null
    },

    /* ───────────── Seguridad ───────────── */
    {
      name: "NMC-Total",
      cat: "seguridad",
      lang: "JavaScript",
      desc: "NMC Total (Network Monitor and Cleaner): monitoreo y limpieza de red en tiempo real con consulta a VirusTotal. Versión React + Electron con varios temas, gráficos interactivos, limpieza programable y ayuda integrada.",
      created: "2025-08-12", pushed: "2026-11-23", stars: 0, featured: true,
      demo: "https://nmc-total.vercel.app", demoLabel: "Abrir app"
    },
    {
      name: "DevSecurityGuard",
      cat: "seguridad",
      lang: "C#",
      desc: "Plataforma de seguridad para desarrolladores frente a ataques a la cadena de suministro: CLI, API REST/SignalR, web y escritorio para analizar ocho gestores de paquetes (npm, pip, cargo…).",
      created: "2025-12-07", pushed: "2025-12-07", stars: 0, demo: null
    },
    {
      name: "WindowsControl",
      cat: "seguridad",
      lang: "C++",
      desc: "Suite de seguridad de endpoint para Windows: protección a nivel de kernel, detección de rootkits (DKOM, SSDT/IDT), análisis de comportamiento y monitoreo del sistema en tiempo real.",
      created: "2025-11-01", pushed: "2025-11-01", stars: 0, demo: null
    },
    {
      name: "SecurityServer-Universal",
      cat: "seguridad",
      lang: "JavaScript",
      desc: "Servidor de seguridad universal en Node.js que centraliza y automatiza medidas de protección para múltiples lenguajes de programación y frameworks.",
      created: "2025-10-15", pushed: "2025-10-15", stars: 0, demo: null
    },

    /* ───────────── Escritorio y herramientas ───────────── */
    {
      name: "ark-asa-server-manager",
      cat: "escritorio",
      lang: "Rust",
      desc: "Gestor de servidores dedicados de ARK: Survival Ascended para escritorio, hecho con Rust + Tauri + React e interfaz inspirada en el juego oficial. Incluye documentación publicada en GitHub Pages.",
      created: "2026-06-06", pushed: "2026-12-25", stars: 0, featured: true,
      demo: "https://maxiusofmaximus.github.io/ark-asa-server-manager/", demoLabel: "Documentación"
    },
    {
      name: "MaxAppsHub",
      cat: "escritorio",
      lang: "Rust",
      desc: "Hub de aplicaciones de escritorio para Windows: se instala desde PowerShell, que descarga la última versión y comprueba su huella SHA-256 antes de instalarla en el menú Inicio.",
      created: "2026-05-02", pushed: "2026-12-25", stars: 0, demo: null
    },
    {
      name: "window-manager-ubuntu",
      cat: "escritorio",
      lang: "JavaScript",
      desc: "Administrador de ventanas nativo para Windows y Ubuntu escrito en Rust + Tauri v2 con frontend React y Vite; reduce el consumo de memoria de ~150 MB a menos de 10 MB.",
      created: "2025-08-16", pushed: "2025-12-14", stars: 0, demo: null
    },
    {
      name: "AsistenteW11",
      cat: "escritorio",
      lang: "C#",
      desc: "Asistente local para Windows 11 en C#/.NET: API minimalista que recibe logs por HTTP, los guarda en archivo, lanza notificaciones toast y se administra desde una interfaz WinForms.",
      created: "2026-04-08", pushed: "2026-04-09", stars: 0, demo: null
    },
    {
      name: "AsistHub",
      cat: "escritorio",
      lang: "C#",
      desc: "Centro de componentes para Windows en C#: CLI, núcleo e interfaz que consumen el catálogo de Components (scripts operativos, DevSecurityGuard y más).",
      created: "2026-04-08", pushed: "2026-04-08", stars: 0, demo: null
    },
    {
      name: "Components",
      cat: "escritorio",
      lang: "PowerShell",
      desc: "Catálogo de componentes de software para AsistHub: metadatos versionados en catalog.json, manifiestos, paquetes y scripts operativos como Active.ps1.",
      created: "2026-04-08", pushed: "2026-04-08", stars: 0, demo: null
    },
    {
      name: "EditApp",
      cat: "escritorio",
      lang: "JavaScript",
      desc: "Editor de traducción de manga e imágenes: frontend React y backend FastAPI con detección de texto por OCR, soporte multilingüe y edición en tiempo real.",
      created: "2025-10-15", pushed: "2025-11-01", stars: 0, demo: null
    },
    {
      name: "MacroApp",
      cat: "escritorio",
      lang: "Python",
      desc: "MacroMaster: automatizador de teclado y ratón minimalista con Tkinter, pyautogui y keyboard; F6 repite una acción en bucle y F8 lo detiene.",
      created: "2025-11-01", pushed: "2025-11-01", stars: 0, demo: null
    },
    {
      name: "FullGamerOptimizer",
      cat: "escritorio",
      lang: "Batchfile",
      desc: "Optimizador para Windows 11 con interfaz Tkinter: aplica ajustes de FPS y red, limpia archivos basura y permite restaurar todos los cambios.",
      created: "2025-10-03", pushed: "2025-10-03", stars: 0, demo: null
    },
    {
      name: "download-lovable",
      cat: "escritorio",
      lang: "Go",
      desc: "CLI en Go que descarga proyectos de Lovable.dev renderizando la SPA con Chrome headless (CDP), detecta iframes y reescribe rutas para archivar la web y verla sin conexión.",
      created: "2026-07-25", pushed: "2026-09-27", stars: 0, demo: null
    },
    {
      name: "cachyOS-omarchy-hyprland-modificado",
      cat: "escritorio",
      lang: "Python",
      desc: "Dotfiles y scripts para personalizar Hyprland sobre Omarchy con comodidades de Windows: Alt+Tab con overlay, Task View con miniaturas reales, snapping de ventanas y portapapeles inteligente.",
      created: "2026-06-04", pushed: "2026-06-05", stars: 0, demo: null
    },
    {
      name: "winget-pkgs",
      cat: "escritorio",
      lang: null,
      desc: "Fork del repositorio comunitario de manifiestos de Windows Package Manager (winget-pkgs) de Microsoft: punto de partida para proponer manifiestos de paquetes para Windows.",
      created: "2026-11-12", pushed: "2026-11-12", stars: 0, fork: true, demo: null
    },

    /* ───────────── Web, datos y gestión ───────────── */
    {
      name: "ie-las-palmas-ptd-diseno",
      cat: "web",
      lang: "HTML",
      desc: "Mock-ups e informe del módulo de Planes de Trabajo Docentes (PTD) para la IE Las Palmas de Envigado: un vistazo visual para validación del rector, con índice web e informe en HTML y PDF.",
      created: "2026-07-15", pushed: "2026-07-15", stars: 0,
      demo: "https://maxiusofmaximus.github.io/ie-las-palmas-ptd-diseno/", demoLabel: "Ver mock-ups"
    },
    {
      name: "ie-las-palmas-externos",
      cat: "web",
      lang: "TypeScript",
      desc: "Cartelera pública de los PTD verificados de la IE Las Palmas: aplicación independiente en TypeScript con Vite, búsqueda por docente, asignatura o tema y filtros por nivel. Repositorio archivado.",
      created: "2026-08-22", pushed: "2026-08-23", stars: 0, archived: true, demo: null
    },
    {
      name: "Mathwise-Front",
      cat: "web",
      lang: "TypeScript",
      desc: "Frontend de Mathwise, una plataforma de cuestionarios de matemáticas con IA, hecha con Next.js y React. Tiene demo en vivo.",
      created: "2026-01-10", pushed: "2026-04-08", stars: 0,
      demo: "https://mathwise-seven.vercel.app", demoLabel: "Ver demo"
    },
    {
      name: "Mathwise-Back",
      cat: "web",
      lang: "TypeScript",
      desc: "API de Mathwise construida con NestJS, Prisma y PostgreSQL (Supabase) o SQLite en local; incluye documentación Swagger y despliegue serverless en Vercel.",
      created: "2026-01-10", pushed: "2026-04-08", stars: 0, demo: null
    },
    {
      name: "notejob",
      cat: "web",
      lang: "TypeScript",
      desc: "NoteJob: espacio de trabajo que convierte ideas capturadas en tareas de investigación y, cuando maduran, en guías de conocimiento reutilizables. Astro SSR, Bun, Cloudflare D1 y Supabase.",
      created: "2026-02-16", pushed: "2026-04-08", stars: 0,
      demo: "https://web-gules-three-10.vercel.app", demoLabel: "Ver demo"
    },
    {
      name: "SatisPage",
      cat: "web",
      lang: "JavaScript",
      desc: "Calculadora de producción para el juego Satisfactory: recetas y constructores en Next.js/React, con scripts de verificación y una guía de errores comunes.",
      created: "2025-06-26", pushed: "2025-08-08", stars: 0,
      demo: "https://satispage.vercel.app", demoLabel: "Abrir app"
    },
    {
      name: "todo-app",
      cat: "web",
      lang: "TypeScript",
      desc: "Aplicación web para gestionar tareas académicas por materias con prioridades, fechas y estados, más OCR e IA para convertir fotos de apuntes en texto y generar explicaciones.",
      created: "2025-08-24", pushed: "2025-08-24", stars: 0, demo: null
    },
    {
      name: "proyecto_admin",
      cat: "web",
      lang: "HTML",
      desc: "Panel de administración con Flask y análisis de datos (pandas, matplotlib) en Python 3.14+, con plantillas HTML y scripts para preparar el entorno en Windows.",
      created: "2026-02-27", pushed: "2026-02-27", stars: 0, demo: null
    },
    {
      name: "FundacionEnsenanzaIntegralGestion",
      cat: "web",
      lang: "HTML",
      desc: "Panel de gestión de la Fundación Enseñanza Integral: API serverless en Node.js con Supabase y frontend estático en public/, desplegable en Vercel.",
      created: "2025-04-10", pushed: "2025-04-10", stars: 0, demo: null
    },
    {
      name: "FundacionEnsenanzaIntegral",
      cat: "web",
      lang: "HTML",
      desc: "Sitio web para la Fundación Enseñanza Integral: formulario de contacto conectado a una tabla de Supabase, con PHP y Composer.",
      created: "2025-04-10", pushed: "2025-05-20", stars: 0, demo: null
    },
    {
      name: "Mi-sitio-web-Talento-tech-",
      cat: "web",
      lang: "HTML",
      desc: "Página web hecha en conjunto en la clase de Talento Tech: varias vistas HTML (inicio, info, contacto, formulario, menú), JavaScript y estilos con Bootstrap.",
      created: "2026-02-10", pushed: "2026-02-12", stars: 0, demo: null
    },
    {
      name: "CSS3",
      cat: "web",
      lang: "HTML",
      desc: "Prácticas de CSS3 del curso de Talento Tech: ejercicios de maquetación y estilos en HTML.",
      created: "2026-02-11", pushed: "2026-02-11", stars: 0, demo: null
    },
    {
      name: "MyPageCefit",
      cat: "web",
      lang: "HTML",
      desc: "Página web de nutrición creada en el Cefit: maquetación HTML con estilos e imágenes.",
      created: "2024-04-27", pushed: "2024-04-27", stars: 0, demo: null
    },
    {
      name: "mock-up",
      cat: "web",
      lang: "HTML",
      desc: "Mock-up web de una página del Sena: ejercicio de maquetación HTML con recursos gráficos.",
      created: "2024-05-22", pushed: "2024-05-23", stars: 0, demo: null
    },
    {
      name: "Plan-Business-Acad-mico",
      cat: "web",
      lang: "CSS",
      desc: "Página web con el plan de costos para la Fundación Enseñanza Integral, un trabajo del Cefit maquetado con HTML y CSS.",
      created: "2024-05-28", pushed: "2024-05-28", stars: 0, demo: null
    },
    {
      name: "blog",
      cat: "web",
      lang: "PHP",
      desc: "Blog en Laravel (PHP) con autenticación de usuarios, listado y detalle de publicaciones, sección de contacto, página «nosotros» y dashboard.",
      created: "2024-05-29", pushed: "2024-07-02", stars: 0, demo: null
    },
    {
      name: "tasks",
      cat: "web",
      lang: "Blade",
      desc: "Gestor de tareas en Laravel con autenticación Sanctum y recursos completos para crear, editar y listar tareas desde el dashboard.",
      created: "2024-06-07", pushed: "2024-07-02", stars: 0, demo: null
    },
    {
      name: "finanzas",
      cat: "web",
      lang: "Blade",
      desc: "Aplicación web de finanzas personales en Laravel: ingresos, gastos, categorías, metas e informes, con autenticación y dashboard.",
      created: "2024-06-11", pushed: "2024-07-02", stars: 0, demo: null
    },
    {
      name: "ape",
      cat: "web",
      lang: "PHP",
      desc: "Proyecto de práctica en Laravel con modelos Eloquent (publicaciones, ventas y servicios), controladores, rutas y vistas Blade.",
      created: "2024-05-30", pushed: "2024-05-30", stars: 0, demo: null
    },

    /* ───────────── Aprendizaje y academia ───────────── */
    {
      name: "Flashcards-Quimica",
      cat: "academia",
      lang: "Kotlin",
      desc: "Flashcards de química para aprender la Ley de los Gases: tarjetas interactivas para web y Android, con APK en las versiones publicadas.",
      created: "2026-05-01", pushed: "2026-05-06", stars: 0,
      demo: "https://maxiusofmaximus.github.io/Flashcards-Quimica/", demoLabel: "Ver demo"
    },
    {
      name: "Sping-Project",
      cat: "academia",
      lang: "Java",
      desc: "Proyecto inicial de Spring Boot con Java y Maven: esqueleto generado con Spring Initializr como primer contacto con el framework.",
      created: "2026-03-19", pushed: "2026-03-19", stars: 0, demo: null
    },
    {
      name: "analisis-de-datos",
      cat: "academia",
      lang: "Python",
      desc: "Introducción al análisis de datos con NumPy, Pandas y Matplotlib: arrays, slicing, operaciones y prácticas guiadas con un conjunto de datos.",
      created: "2026-02-25", pushed: "2026-02-26", stars: 0, demo: null
    },
    {
      name: "cajero-cefit",
      cat: "academia",
      lang: "Python",
      desc: "Simulador de cajero automático para el Cefit: cuentas de ahorros, cuenta corriente y operaciones bancarias básicas.",
      created: "2024-04-30", pushed: "2024-05-15", stars: 0, demo: null
    },
    {
      name: "db_php",
      cat: "academia",
      lang: "PHP",
      desc: "Trabajo del Cefit que conecta una base de datos con PHP para practicar consultas y formularios.",
      created: "2024-05-09", pushed: "2024-05-09", stars: 0, demo: null
    },
    {
      name: "POO_2",
      cat: "academia",
      lang: "Python",
      desc: "Ejercicio del Cefit sobre herencia en Python: clases padre e hija con métodos y atributos compartidos.",
      created: "2024-05-27", pushed: "2024-05-27", stars: 0, demo: null
    },
    {
      name: "POO",
      cat: "academia",
      lang: "Python",
      desc: "Trabajo del Cefit que combina bases de datos y programación orientada a objetos en Python.",
      created: "2023-11-23", pushed: "2023-12-01", stars: 1, demo: null
    },
    {
      name: "tkinter-python",
      cat: "academia",
      lang: "Python",
      desc: "Aprendizaje de interfaces gráficas con Tkinter en Python: ejercicios y pequeños programas de escritorio.",
      created: "2024-05-03", pushed: "2024-05-03", stars: 0, demo: null
    },
    {
      name: "CursoPython_BraisMoure",
      cat: "academia",
      lang: "Python",
      desc: "Inicios del curso de Python de 50 horas de Brais Moure: primer programa «hola mundo» y configuración del entorno.",
      created: "2024-05-03", pushed: "2024-05-03", stars: 0, demo: null
    },
    {
      name: "CursoMaster-python",
      cat: "academia",
      lang: null,
      desc: "Repositorio de seguimiento del curso máster de Python.",
      created: "2024-05-03", pushed: "2024-05-03", stars: 0, demo: null
    },
    {
      name: "evidencia-desempenno",
      cat: "academia",
      lang: "Python",
      desc: "Evidencia de desempeño del Cefit (marzo de 2024): jerarquía de clases en Python con empleados, salarios y designación de cargos mediante herencia.",
      created: "2024-03-01", pushed: "2024-03-01", stars: 0, demo: null
    },
    {
      name: "proyecto1",
      cat: "academia",
      lang: "TeX",
      desc: "Proyecto 1 del Cefit (módulo 1): talleres y prácticas de Python (FizzBuzz, adivinanza de números, ejercicios de lógica) junto con documentos y enunciados.",
      created: "2023-09-29", pushed: "2023-09-30", stars: 0, demo: null
    },
    {
      name: "colegiodb",
      cat: "academia",
      lang: null,
      desc: "Modelo de base de datos de un colegio para el Cefit, escrito en SQL.",
      created: "2023-11-23", pushed: "2023-11-23", stars: 0, demo: null
    },
    {
      name: "universidaddb-restaurantedb",
      cat: "academia",
      lang: null,
      desc: "Dos modelos de bases de datos en SQL para el Cefit: una universidad y un restaurante.",
      created: "2023-11-23", pushed: "2023-11-23", stars: 0, demo: null
    },
    {
      name: "Servicio_militar",
      cat: "academia",
      lang: null,
      desc: "Evidencia de la actividad de Gestión de Base de Datos I: modelo SQL para el servicio militar.",
      created: "2023-11-11", pushed: "2023-11-11", stars: 0, demo: null
    }
  ]
};
