{
  const apps = Array.isArray(window.APPS) ? window.APPS : [];
  const list = document.getElementById('apps');
  const filters = document.getElementById('filters');
  const stats = document.getElementById('stats');

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const month = (value) => {
    const [y, m] = String(value || '').split('-').map(Number);
    if (!y || !m) return '';
    return new Date(y, m - 1, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  };

  const kinds = [...new Set(apps.map((a) => a.kind).filter(Boolean))];
  const techs = new Set(apps.flatMap((a) => a.tags || []));
  const live = apps.filter((a) => a.url).length;
  stats.innerHTML = [
    ['Proyectos', apps.length],
    ['Se usan online', live],
    ['Categorías', kinds.length],
    ['Tecnologías', techs.size]
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');

  let active = 'Todas';
  const renderFilters = () => {
    filters.innerHTML = ['Todas', ...kinds].map((k) => {
      const count = k === 'Todas' ? apps.length : apps.filter((a) => a.kind === k).length;
      return `<button type="button" aria-pressed="${k === active}" data-kind="${esc(k)}">${esc(k)} <span>${count}</span></button>`;
    }).join('');
  };

  // El botón principal depende de dónde se puede usar el proyecto.
  const primary = (a) => {
    if (a.url) return { href: a.url, label: 'Abrir', icon: '↗', status: 'En línea', cls: 'live' };
    if (a.download) return { href: a.download, label: 'Descargar', icon: '↓', status: 'Descargable', cls: 'download' };
    return { href: a.repo, label: 'Ver código', icon: '↗', status: 'Código', cls: 'code' };
  };

  const card = (a) => {
    const p = primary(a);
    const showRepo = a.repo && p.href !== a.repo;
    return `
    <li class="card">
      <a class="thumb" href="${esc(p.href)}" aria-label="${esc(p.label)}: ${esc(a.name)}">
        <img src="${esc(a.image)}" alt="" loading="lazy" width="640" height="400">
        <span class="status ${p.cls}">${esc(p.status)}</span>
        <span class="kind">${esc(a.kind)}</span>
      </a>
      <div class="body">
        <h3><a href="${esc(p.href)}">${esc(a.name)}</a></h3>
        ${a.tagline ? `<p class="tagline">${esc(a.tagline)}</p>` : ''}
        <p class="desc">${esc(a.description)}</p>
        <ul class="tags">${(a.tags || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="actions">
          <a class="btn primary" href="${esc(p.href)}">${esc(p.label)} <span aria-hidden="true">${p.icon}</span></a>
          ${showRepo ? `<a class="btn" href="${esc(a.repo)}">Código</a>` : ''}
          ${a.updated ? `<span class="updated">${esc(month(a.updated))}</span>` : ''}
        </div>
      </div>
    </li>`;
  };

  const render = () => {
    const shown = active === 'Todas' ? apps : apps.filter((a) => a.kind === active);
    list.innerHTML = shown.map(card).join('') + `
      <li class="card soon" aria-hidden="true">
        <div class="soon-inner"><span>+</span><p>Próximo proyecto</p></div>
      </li>`;
  };

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-kind]');
    if (!button) return;
    active = button.dataset.kind;
    renderFilters();
    render();
  });

  renderFilters();
  render();
}
