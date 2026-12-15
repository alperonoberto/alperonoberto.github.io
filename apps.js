// Lista de apps del panel. Para añadir una nueva, copia un bloque y cambia sus datos.
// Se muestran en este orden (pon arriba la más reciente).
//
//   name         Nombre de la app.
//   tagline      Subtítulo corto (opcional).
//   description  Una o dos frases sobre qué hace.
//   url          Dirección donde está publicada.
//   repo         Repositorio en GitHub (opcional).
//   image        Miniatura 16:10 dentro de /assets (png, jpg, webp o svg).
//   kind         Categoría para los filtros: «Juego», «Web», «Herramienta»…
//   tags         Tecnologías.
//   updated      Mes de la última actualización, como «2026-12».
window.APPS = [
  {
    name: 'Umbra',
    tagline: 'La última vigilia',
    description: 'RPG roguelite de mazmorras por turnos en pixel art isométrico, con jefes, música 8 bits, controles táctiles y guardado en la nube.',
    url: 'https://alperonoberto.github.io/umbra/',
    repo: 'https://github.com/alperonoberto/umbra',
    image: 'assets/umbra.png',
    kind: 'Juego',
    tags: ['Angular', 'Phaser', 'Firebase'],
    updated: '2026-12'
  },
  {
    name: 'Pokédex',
    tagline: 'Con datos de PokéAPI',
    description: 'Explora Pokémon con búsqueda por nombre o número, filtros por tipo, paginación y fichas de detalle con estadísticas.',
    url: 'https://alperopokedex.netlify.app',
    repo: 'https://github.com/alperonoberto/astro-pokedex',
    image: 'assets/pokedex.svg',
    kind: 'Web',
    tags: ['Astro', 'React'],
    updated: '2026-11'
  }
];
