const SOCIAL_ICONS = {
  tiktok: {
    label: 'TikTok',
    svg: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
      </svg>
    `,
  },
  instagram: {
    label: 'Instagram',
    svg: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    `,
  },
  youtube: {
    label: 'YouTube Shorts',
    svg: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
      </svg>
    `,
  },
  threads: {
    label: 'Threads',
    svg: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M19 12a7 7 0 1 0-3.2 5.9"></path>
        <path d="M12 8.5c2 0 3.5 1.3 3.5 3.3 0 2.1-1.3 3.2-3 3.2-1.4 0-2.5-.9-2.5-2.1 0-1.3 1.1-2.1 2.5-2.1 1.1 0 2 .5 2.7 1.3"></path>
      </svg>
    `,
  },
};

function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderProfile(profile) {
  if (!profile) return;

  const nameEl = document.getElementById('profile-name');
  const bioEl = document.getElementById('profile-bio');
  const avatarImg = document.getElementById('avatar-img');

  if (nameEl && profile.name) nameEl.textContent = profile.name;
  if (bioEl && profile.bio) bioEl.textContent = profile.bio;
  if (avatarImg && profile.avatar) {
    avatarImg.src = profile.avatar;
  }
}

function renderSocials(socials) {
  const row = document.getElementById('socials-row');
  if (!row) return;

  if (!Array.isArray(socials) || socials.length === 0) {
    row.innerHTML = '';
    return;
  }

  row.innerHTML = socials
    .map((item) => {
      const key = String(item.platform || '').toLowerCase().trim();
      const icon = SOCIAL_ICONS[key];
      if (!icon) return '';

      const url = escapeHTML(item.url || '#');
      return `
        <a
          class="social-icon-link"
          href="${url}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHTML(icon.label)}"
          title="${escapeHTML(icon.label)}"
        >
          ${icon.svg}
        </a>
      `;
    })
    .join('');
}

function renderLinks(links) {
  const stack = document.getElementById('links-stack');
  if (!stack) return;

  if (!Array.isArray(links) || links.length === 0) {
    stack.innerHTML = `<p class="status-message">Belum ada tautan di <code>links.json</code>.</p>`;
    return;
  }

  stack.innerHTML = links
    .map((item) => {
      const title = escapeHTML(item.title || 'Link');
      const url = escapeHTML(item.url || '#');
      const thumb = typeof item.thumbnail === 'string' ? item.thumbnail.trim() : '';
      const hasThumb = thumb.length > 0;

      return `
        <a
          class="link-btn${hasThumb ? ' has-thumb' : ''}"
          href="${url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${
            hasThumb
              ? `<img class="link-thumb" src="${escapeHTML(thumb)}" alt="" onerror="this.parentElement.classList.remove('has-thumb'); this.remove();" />`
              : ''
          }
          <span class="link-title">${title}</span>
        </a>
      `;
    })
    .join('');
}

async function init() {
  const stack = document.getElementById('links-stack');
  if (!stack) return;

  try {
    const response = await fetch('./links.json?v=4', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while fetching ./links.json`);
    }
    const data = await response.json();

    renderProfile(data.profile);
    renderSocials(data.socials);
    renderLinks(data.links);
  } catch (err) {
    console.error('Failed to load ./links.json:', err);
    stack.innerHTML = `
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
