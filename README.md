# Portafolio web — proyectos públicos de @maxiusofmaximus

Sitio estático que reúne **los 64 repositorios públicos** de
[github.com/maxiusofmaximus](https://github.com/maxiusofmaximus) (63 propios + 1 fork) con
descripciones en español, búsqueda, filtros por categoría y lenguaje, proyectos destacados y
gráficos del perfil.

URL prevista al publicar con GitHub Pages: **https://tester-excubia.github.io/portafolio-maxius/** (ver [Publicación](#publicación)).

## Estructura

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Página única: cabecera, hero, destacados, proyectos, cifras, «sobre este portafolio» y pie. |
| `css/styles.css` | Todo el diseño: tokens de color, tema oscuro y claro, rejilla responsive, animaciones y accesibilidad. |
| `js/data.js` | Datos normalizados de los 64 proyectos (categoría, descripción en español, lenguaje, fechas, demo verificada…). |
| `js/app.js` | Lógica sin dependencias: render de tarjetas, búsqueda, filtros, orden, gráficos, tema y atajo `/`. |
| `favicon.svg` | Icono del sitio (marca «M» con degradado). |
| `.nojekyll` | Evita que GitHub Pages procese el sitio con Jekyll. |
| `data/expected.txt` | Resumen compacto de la instantánea de la API pública de GitHub (28-12-2026): nombre, lenguaje, fechas, estrellas, fork, archivado y homepage de cada repositorio. |
| `tests/validate.ps1` | Comprobaciones automáticas de datos, HTML/CSS/JS y configuración de publicación. |
| `.github/workflows/pages.yml` | Flujo que empaqueta y despliega el sitio en GitHub Pages en cada push a `main` (requiere activar Pages una vez; ver [Publicación](#publicación)). |

## Características

- **Sin dependencias ni build**: HTML, CSS y JavaScript puro. No hay peticiones a terceros (ni fuentes, ni CDN, ni API en vivo), así que funciona también abriendo `index.html` desde el disco.
- **64 tarjetas** con descripción propia, lenguaje con color, fecha de actualización, estrellas, insignias de *fork* / *archivado* y enlaces al repositorio y a la demo cuando existe.
- **Buscador** insensible a mayúsculas y tildes, con búsqueda por varias palabras (nombre, descripción, lenguaje, categoría…).
- **Filtros** por categoría (IA y agentes · Videojuegos y motores · Seguridad · Escritorio y herramientas · Web, datos y gestión · Aprendizaje y academia) y por lenguaje, combinables con el buscador.
- **Orden**: más recientes, destacados primero, nombre (A–Z) o más estrellas.
- **Cifras**: repositorios por año de creación, lenguajes principales y reparto por categoría, calculados en el navegador a partir de `js/data.js`.
- **Tema oscuro y claro** con conmutador (se recuerda en `localStorage`), diseño responsive, foco visible, `prefers-reduced-motion` y atajo de teclado `/` para buscar.

## Datos y demos

- Fuente: `https://api.github.com/users/maxiusofmaximus/repos?per_page=100&type=owner` (64 repositorios). La respuesta cruda de la API se guardó en la copia local (`data/repos.snapshot.json`); en el repositorio publicado queda su resumen en `data/expected.txt`.
- Las descripciones se redactaron a partir de cada repositorio, su README y su estructura de archivos.
- Los 9 enlaces de demo/documentación se comprobaron con respuesta HTTP 200 el 28-12-2026:
  `aletheia-demo`, `ark-asa-server-manager` (documentación), `ConsoleEngine` (documentación),
  `NMC-Total`, `Flashcards-Quimica`, `Mathwise-Front`, `notejob`, `SatisPage` e
  `ie-las-palmas-ptd-diseno`. Otras homepages de la API que devolvían 404/500 ese día no se enlazan.

## Ver en local

Abre `index.html` directamente en el navegador o usa la vista previa de tu editor. No hace falta servidor.

## Pruebas

```powershell
powershell -ExecutionPolicy Bypass -File tests\validate.ps1
```

Comprueba que los 64 repositorios de `js/data.js` coinciden con la instantánea de GitHub (nombres,
fechas, lenguajes, estrellas y banderas de fork/archivado), que no hay duplicados ni categorías
inválidas, que el HTML referencia los archivos correctos, que no se cargan recursos externos y que
el flujo de Pages está bien definido. En la copia local contrasta con `data/repos.snapshot.json`
(la respuesta cruda de la API); en un clon del repositorio usa `data/expected.txt`.

## Publicación

**Requisito previo (una sola vez): activar GitHub Pages en el repositorio.**

1. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**
   (o con la API: `POST /repos/{owner}/{repo}/pages` con `{"build_type": "workflow"}` usando un PAT
   clásico con scope `repo`, o un token de permisos finos o de GitHub App con los permisos de
   repositorio **«Pages: write» y «Administration: write»**; ambos son obligatorios para crear el
   sitio de Pages).
2. Tener el sitio en la rama `main`. El flujo `.github/workflows/pages.yml` se ejecuta en cada push
   a `main` (o a mano desde *Actions → «Publicar en GitHub Pages» → Run workflow*): descarga el
   repositorio, ejecuta `actions/configure-pages@v6` sin `enablement`, empaqueta el sitio con
   `actions/upload-pages-artifact@v5` y lo despliega con `actions/deploy-pages@v5` usando el
   `GITHUB_TOKEN` del flujo (permisos `pages: write` e `id-token: write`).

**Por qué el flujo no activa Pages por sí solo:** el input `enablement: true` de
`actions/configure-pages` exige un token distinto de `GITHUB_TOKEN`: un PAT clásico con scope
`repo`, o un token de permisos finos o de GitHub App con los permisos de repositorio
**«Pages: write» y «Administration: write»** (ambos obligatorios: la API de GitHub los pide para
crear el sitio de Pages y la acción pide `pages: write` y `administration: write`). El
`GITHUB_TOKEN` predeterminado no puede crear el sitio de Pages. Si se quiere que el propio flujo
lo active, hay que guardar ese PAT en un secreto (por ejemplo `PAGES_TOKEN`) y pasar
`token: ${{ secrets.PAGES_TOKEN }}` junto con `enablement: true`.

La URL resultante es `https://tester-excubia.github.io/portafolio-maxius/`.
