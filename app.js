const ICONS = {
  instagram: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  `,
  tiktok: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
    </svg>
  `,
  youtube: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
    </svg>
  `,
  threads: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M19 12a7 7 0 1 0-3.2 5.9"></path>
      <path d="M12 8.5c2 0 3.5 1.3 3.5 3.3 0 2.1-1.3 3.2-3 3.2-1.4 0-2.5-.9-2.5-2.1 0-1.3 1.1-2.1 2.5-2.1 1.1 0 2 .5 2.7 1.3"></path>
    </svg>
  `,
  bag: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  `,
  dial: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1"></path>
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path>
      <line x1="6" y1="2" x2="6" y2="4"></line>
      <line x1="10" y1="2" x2="10" y2="4"></line>
      <line x1="14" y1="2" x2="14" y2="4"></line>
    </svg>
  `,
  arrow: `
    <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  `,
  coffeeFallback: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1"></path>
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path>
      <line x1="6" y1="2" x2="6" y2="4"></line>
      <line x1="10" y1="2" x2="10" y2="4"></line>
      <line x1="14" y1="2" x2="14" y2="4"></line>
    </svg>
  `,
};

function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isExternalUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

function linkAttributes(url) {
  if (isExternalUrl(url)) {
    return `href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer"`;
  }
  return `href="#" onclick="return false;" aria-disabled="true"`;
}

function renderProfile(profile) {
  const initials = escapeHTML(profile.initials || 'OB');
  const name = escapeHTML(profile.name || '');
  const bio = escapeHTML(profile.bio || '');
  const avatarSrc = escapeHTML(profile.avatar || 'avatar.jpg');

  return `
    <header class="profile">
      <div class="avatar-wrap">
        <div class="avatar-inner" id="avatar-container">
          <img
            src="${avatarSrc}"
            alt="${name}"
            class="avatar-img"
            id="avatar-img"
          />
        </div>
      </div>
      <div class="profile-text">
        <h1 class="profile-name">${name}</h1>
        <p class="profile-bio">${bio}</p>
      </div>
    </header>
  `;
}

function attachAvatarFallback(initials) {
  const img = document.getElementById('avatar-img');
  const container = document.getElementById('avatar-container');
  if (!img || !container) return;

  const showFallback = () => {
    container.innerHTML = `
      <div class="avatar-fallback" aria-label="${escapeHTML(initials)}">
        ${ICONS.coffeeFallback}
        <span>${escapeHTML(initials)}</span>
      </div>
    `;
  };

  img.addEventListener('error', showFallback);

  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

function renderFeatured(featured) {
  if (!featured) return '';
  const icon = ICONS[featured.icon] || ICONS.bag;
  return `
    <section aria-label="Featured">
      <a class="featured-cta" ${linkAttributes(featured.url)}>
        <div class="featured-cta-left">
          <span class="featured-icon">${icon}</span>
          <span class="featured-copy">
            <span class="featured-title">${escapeHTML(featured.title)}</span>
            ${
              featured.subtitle
                ? `<span class="featured-subtitle">${escapeHTML(featured.subtitle)}</span>`
                : ''
            }
          </span>
        </div>
        ${ICONS.arrow}
      </a>
    </section>
  `;
}

function renderSocials(socials) {
  if (!Array.isArray(socials) || socials.length === 0) return '';
  const items = socials
    .map((item) => {
      const icon = ICONS[item.icon] || ICONS.instagram;
      return `
        <a class="social-card" ${linkAttributes(item.url)}>
          <span class="social-icon">${icon}</span>
          <span class="social-meta">
            <span class="social-name">${escapeHTML(item.name)}</span>
            <span class="social-handle">${escapeHTML(item.handle)}</span>
          </span>
        </a>
      `;
    })
    .join('');

  return `
    <section class="section" aria-labelledby="socials-heading">
      <h2 class="section-label" id="socials-heading">Socials</h2>
      <div class="socials-grid">${items}</div>
    </section>
  `;
}

function renderTools(tools) {
  if (!Array.isArray(tools) || tools.length === 0) return '';
  const items = tools
    .map((tool) => {
      const icon = ICONS[tool.icon] || ICONS.dial;
      return `
        <a class="card-link" ${linkAttributes(tool.url)}>
          <span class="card-left">
            <span class="card-icon">${icon}</span>
            <span class="card-copy">
              <span class="card-title">${escapeHTML(tool.title)}</span>
              ${
                tool.subtitle
                  ? `<span class="card-subtitle">${escapeHTML(tool.subtitle)}</span>`
                  : ''
              }
            </span>
          </span>
          <span class="card-right">
            ${tool.badge ? `<span class="badge">${escapeHTML(tool.badge)}</span>` : ''}
            <span class="muted-arrow">${ICONS.arrow}</span>
          </span>
        </a>
      `;
    })
    .join('');

  return `
    <section class="section" aria-labelledby="tools-heading">
      <h2 class="section-label" id="tools-heading">Tools</h2>
      <div class="card-list">${items}</div>
    </section>
  `;
}

function renderGear(gear) {
  if (!Array.isArray(gear) || gear.length === 0) return '';
  const items = gear
    .map((item) => {
      const placeholderClass = isExternalUrl(item.url) ? '' : ' is-placeholder';
      return `
        <a class="card-link${placeholderClass}" ${linkAttributes(item.url)}>
          <span class="card-copy">
            <span class="card-title">${escapeHTML(item.title)}</span>
            ${
              item.subtitle
                ? `<span class="card-subtitle">${escapeHTML(item.subtitle)}</span>`
                : ''
            }
          </span>
          <span class="card-right">
            ${item.tag ? `<span class="badge">${escapeHTML(item.tag)}</span>` : ''}
            ${
              isExternalUrl(item.url)
                ? `<span class="muted-arrow">${ICONS.arrow}</span>`
                : ''
            }
          </span>
        </a>
      `;
    })
    .join('');

  return `
    <section class="section" aria-labelledby="gear-heading">
      <h2 class="section-label" id="gear-heading">Gear Setup</h2>
      <div class="card-list">${items}</div>
    </section>
  `;
}

function renderFooter(footer) {
  if (!footer?.text) return '';
  return `<footer class="footer">${escapeHTML(footer.text)}</footer>`;
}

async function init() {
  const app = document.getElementById('app');
  if (!app) return;

  try {
    const response = await fetch('links.json', { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();

    app.innerHTML = [
      renderProfile(data.profile || {}),
      renderFeatured(data.featured),
      renderSocials(data.socials),
      renderTools(data.tools),
      renderGear(data.gear),
      renderFooter(data.footer),
    ].join('');

    attachAvatarFallback(data.profile?.initials || 'OB');
  } catch (err) {
    console.error('Failed to load links.json:', err);
    app.innerHTML = `
      <p class="status-message">
        Gagal memuat <code>links.json</code>. Pastikan halaman dijalankan melalui web server atau GitHub Pages.
      </p>
    `;
  }
}

document.addEventListener('DOMContentLoaded', init);
