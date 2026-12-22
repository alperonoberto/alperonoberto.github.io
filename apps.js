// Lista de proyectos del panel. Para añadir uno nuevo, copia un bloque y cambia sus datos.
// Se muestran en este orden (pon arriba lo más reciente o lo que quieras destacar).
//
//   name         Nombre del proyecto.
//   tagline      Subtítulo corto (opcional).
//   description  Una o dos frases sobre qué hace.
//   url          Dirección donde se puede usar en el navegador (opcional).
//   download     Página de descarga, para apps de escritorio (opcional).
//   repo         Repositorio en GitHub (opcional).
//   image        Miniatura 16:10 dentro de /assets (png, jpg, webp o svg).
//   kind         Categoría para los filtros: «Juego», «Web», «Escritorio»…
//   tags         Tecnologías.
//   updated      Mes de la última actualización, como «2026-12».
//
// Si tiene url, el botón principal es «Abrir»; si solo tiene download, «Descargar»;
// si no tiene ninguno de los dos, «Ver código».
window.APPS = [
    {
    name: 'Mareta',
    tagline: 'Un pueblo sobre el mar',
    description: 'Juego tranquilo de construir ciudades: toca el agua para levantar casas, gana monedas, cuida de tus vecinos y convierte una cala en la Perla de la costa.',
    url: 'https://alperonoberto.github.io/mareta/',
    repo: 'https://github.com/alperonoberto/mareta',
    image: 'assets/mareta.jpg',
    kind: 'Juego',
    tags: ['JavaScript', 'Three.js', 'Firebase'],
    updated: '2026-12'
  },
  {
    name: 'Bote',
    tagline: 'Ping pong de feria',
    description: 'Cada golpe engorda el bote y quien gana el punto se lo lleva. Farolillos con bonificaciones, efectos y golpes especiales, contra bots o en salas en línea.',
    url: 'https://alperonoberto.github.io/bote-ping-pong/',
    repo: 'https://github.com/alperonoberto/bote-ping-pong',
    image: 'assets/bote.png',
    kind: 'Juego',
    tags: ['JavaScript', 'Three.js', 'WebRTC'],
    updated: '2026-12'
  },
  {
    name: 'Ráfaga',
    tagline: 'Tiros a toda velocidad',
    description: 'FPS rápido con seis armas y tres escenarios, contra bots o en línea con hasta 10 jugadores. Se juega en ordenador, con teclado y ratón.',
    url: 'https://alperonoberto.github.io/rafaga-fps/',
    repo: 'https://github.com/alperonoberto/rafaga-fps',
    image: 'assets/rafaga.png',
    kind: 'Juego',
    tags: ['JavaScript', 'Three.js', 'WebRTC'],
    updated: '2026-12'
  },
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
  },
  {
    name: 'Gestor de PDFs',
    tagline: 'Unir, comprimir y convertir',
    description: 'App de escritorio para unir y comprimir PDF o convertirlos a Markdown, con arrastrar y soltar y actualizaciones automáticas.',
    download: 'https://github.com/alperonoberto/unidor_pdfs/releases/latest',
    repo: 'https://github.com/alperonoberto/unidor_pdfs',
    image: 'assets/unidor-pdfs.png',
    kind: 'Escritorio',
    tags: ['Python', 'CustomTkinter', 'PyMuPDF'],
    updated: '2026-12'
  },
  {
    name: "Homer's Web Page",
    tagline: 'Internet de los 90',
    description: 'Recreación interactiva de la página web de Homer de Los Simpson, con su estética de Netscape, animaciones y sonidos sintetizados.',
    url: 'https://alperonoberto.github.io/homer/',
    repo: 'https://github.com/alperonoberto/homer-webpage',
    image: 'assets/homer.png',
    kind: 'Web',
    tags: ['HTML', 'CSS', 'JavaScript'],
    updated: '2026-11'
  },
  {
    name: 'Repositor.io',
    tagline: 'Proyecto de fin de ciclo',
    description: 'Aplicación full stack para crear repositorios y subir, organizar y descargar archivos, con cuentas de usuario y API REST.',
    repo: 'https://github.com/alperonoberto/TFC',
    image: 'assets/repositorio.png',
    kind: 'Full stack',
    tags: ['Angular', '.NET', 'SQL Server'],
    updated: '2023-06'
  },
  {
    name: 'El tiempo',
    tagline: 'Previsión por ciudad',
    description: 'Busca una ciudad y muestra temperatura, sensación térmica, viento y humedad, con una foto de fondo del lugar.',
    repo: 'https://github.com/alperonoberto/angularWeatherApp',
    image: 'assets/tiempo.png',
    kind: 'Web',
    tags: ['Angular', 'OpenWeather'],
    updated: '2023-08'
  },
  {
    name: 'Dithering Floyd-Steinberg',
    tagline: 'Procesado de imagen',
    description: 'Aplica el algoritmo de difusión de error de Floyd-Steinberg a cualquier imagen JPG para reducirla a blanco y negro.',
    repo: 'https://github.com/alperonoberto/Floyd-Steinberg-dithering',
    image: 'assets/dithering.png',
    kind: 'Escritorio',
    tags: ['Processing', 'Java'],
    updated: '2023-09'
  },
  {
    name: 'Tetris en la terminal',
    tagline: 'Se juega desde la consola',
    description: 'Tetris que se dibuja con caracteres en la terminal y se controla con el teclado, sin interfaz gráfica.',
    repo: 'https://github.com/alperonoberto/CMDtetris',
    image: 'assets/tetris.png',
    kind: 'Juego',
    tags: ['Node.js'],
    updated: '2023-09'
  }
];
