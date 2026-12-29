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
  const list = document.getElementById('links-list');
  if (!list) return;

  try {
    const response = await fetch('./links.json?v=3', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while fetching ./links.json`);
    }
    const data = await response.json();
    const links = Array.isArray(data) ? data : [];
    if (!Array.isArray(data)) {
      console.warn('Expected links.json to be a JSON array, received:', typeof data);
    }
    renderLinks(links);
  } catch (err) {
    console.error('Failed to load ./links.json:', err);
    list.innerHTML = `
      <p class="status-message">
        Gagal memuat daftar tautan dari <code>links.json</code>. Silakan muat ulang halaman.
      </p>
    `;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
