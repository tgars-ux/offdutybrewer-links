const COFFEE_FALLBACK_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M17 8h1a4 4 0 1 1 0 8h-1"></path>
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path>
    <line x1="6" y1="2" x2="6" y2="4"></line>
    <line x1="10" y1="2" x2="10" y2="4"></line>
    <line x1="14" y1="2" x2="14" y2="4"></line>
  </svg>
`;

const ARROW_SVG = `
  <svg class="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
`;

function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function attachAvatarFallback() {
  const img = document.getElementById('avatar-img');
  const container = document.getElementById('avatar-container');
  if (!img || !container) return;

  const showFallback = () => {
    container.innerHTML = `
      <div class="avatar-fallback" aria-label="OB">
        ${COFFEE_FALLBACK_SVG}
        <span>OB</span>
      </div>
    `;
  };

  img.addEventListener('error', showFallback);

  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

function renderLinks(links) {
  const list = document.getElementById('links-list');
  if (!list) return;

  if (!Array.isArray(links) || links.length === 0) {
    list.innerHTML = `<p class="status-message">Belum ada tautan di <code>links.json</code>.</p>`;
    return;
  }

  list.innerHTML = links
    .map((item, index) => {
      const number = item.number ?? index + 1;
      const title = escapeHTML(item.title || `Link ${number}`);
      const url = escapeHTML(item.url || '#');

      return `
        <a
          class="link-btn"
          href="${url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="link-left">
            <span class="link-number">${escapeHTML(number)}</span>
            <span class="link-title">${title}</span>
          </span>
          ${ARROW_SVG}
        </a>
      `;
    })
    .join('');
}

async function init() {
  attachAvatarFallback();

  const list = document.getElementById('links-list');
  if (!list) return;

  try {
    const response = await fetch('links.json', { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const links = await response.json();
    renderLinks(links);
  } catch (err) {
    console.error('Failed to load links.json:', err);
    list.innerHTML = `
      <p class="status-message">
        Gagal memuat <code>links.json</code>. Pastikan halaman dijalankan melalui web server atau GitHub Pages.
      </p>
    `;
  }
}

document.addEventListener('DOMContentLoaded', init);
