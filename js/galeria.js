/* ── LOADER ── */
const loader = document.getElementById('loader');
const loaderPct = document.getElementById('loaderPct');
let pct = 0;

function tickLoader() {
  const r = Math.random();
  let delta, delay;
  if (r < 0.07) {
    delta = -(Math.floor(Math.random() * 6) + 2);
    delay = Math.floor(Math.random() * 150) + 80;
  } else if (r < 0.22) {
    delta = 0;
    delay = Math.floor(Math.random() * 700) + 350;
  } else if (r < 0.38) {
    delta = Math.floor(Math.random() * 9) + 6;
    delay = Math.floor(Math.random() * 50) + 20;
  } else {
    delta = Math.floor(Math.random() * 3) + 1;
    delay = Math.floor(Math.random() * 220) + 100;
  }
  pct = Math.max(0, Math.min(99, pct + delta));
  loaderPct.textContent = String(pct).padStart(3, '0');
  setTimeout(tickLoader, delay);
}

const MIN_LOADER_MS = 2000;
const loaderStart = Date.now();

window.addEventListener('load', () => {
  const elapsed = Date.now() - loaderStart;
  const wait = Math.max(0, MIN_LOADER_MS - elapsed);
  setTimeout(() => {
    pct = 100;
    loaderPct.textContent = '100';
    setTimeout(() => loader.classList.add('hidden'), 400);
  }, wait);
});

tickLoader();

/* ── GALERÍA ── */
const fotos = [
  { src: 'photo33.webp',           alt: 'Fotografía 033',          num: '033',  clase: 'tall', caption: 'Fiestas de la Cerveza', location: 'Entre Ríos - 2025' },
  { src: 'photo46.webp',           alt: 'Fotografía 046',          num: '0046',               caption: 'Cumple primer año', location: 'Caba, Bs As - 2018' },
  { src: 'garibaldi112.webp', alt: 'Fotografía Garibaldi 112', num: '112', clase: 'tall', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: '_CSC8251.webp',          alt: 'Guantes de jardinería, pala y plantas variegadas sobre cemento a pleno sol', num: '8251', clase: 'tall', caption: 'Randon · Catálogo de primavera', location: 'Producto - 2024' },
  { src: 'photo74.webp',           alt: 'Fotografía 074',          num: '074',  clase: 'wide', caption: 'Lo de Mario', location: 'Bs As, CABA - 2017' },
  { src: '_CSC1847.webp', alt: 'Fotografía 1847', num: '1847', clase: 'wide', caption: 'Gastronomía' },
  { src: 'photo4.webp',            alt: 'Fotografía 004',          num: '004', caption: 'Gastronomía' },
  { src: 'photo67.webp',           alt: 'Fotografía 067',          num: '067',  clase: 'tall' },
  { src: 'garibaldi016.webp', alt: 'Fotografía Garibaldi 016', num: '016', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'photo50.webp',           alt: 'Fotografía 050',          num: '050',                caption: 'Skate Park', location: 'Perú - 2018' },
  { src: '_CSC1687.webp',          alt: 'Fotografía 1687',         num: '1687', clase: 'wide', caption: 'Fiestas de la Cerveza', location: 'Entre Ríos - 2026' },
  { src: 'garibaldi132.webp', alt: 'Fotografía Garibaldi 132', num: '132', clase: 'tall', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'photo91.webp',           alt: 'Fotografía 091',          num: '091',  clase: 'tall', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'photo6.webp',            alt: 'Fotografía 006',          num: '006'                },
  { src: 'bolognesa.webp', alt: 'Fotografía Bolognesa', num: 'Bolognesa', caption: 'Gastronomía' },
  { src: 'garibaldi037.webp', alt: 'Fotografía Garibaldi 037', num: '037', clase: 'tall', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'photo92.webp',           alt: 'Fotografía 092',          num: '092',                caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: '_CSC1959.webp', alt: 'Fotografía 1959', num: '1959', clase: 'tall', caption: 'Gastronomía' },
  { src: 'photo9.webp',            alt: 'Fotografía 009',          num: '009',  clase: 'tall', caption: 'Nina Portela', location: 'Zona Oeste - 2025' },
  { src: 'DSC_0005.webp',          alt: 'Fotografía DSC0005',      num: '0005',               caption: 'El Emergente', location: 'Bs As, CABA - 2019' },
  { src: 'garibaldi035.webp', alt: 'Fotografía Garibaldi 035', num: '035', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: '_CSC0802.webp',          alt: 'Fotografía CSC0802',      num: '0802'               },
  { src: 'garibaldi059.webp',      alt: 'Fotografía Garibaldi 059',num: '0059', clase: 'wide', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: '_CSC1916.webp', alt: 'Fotografía 1916', num: '1916', clase: 'tall', caption: 'Gastronomía' },
  { src: '_CSC2067.webp',          alt: 'Fotografía CSC2067',      num: '2067', clase: 'tall', caption: 'Sanguccito', location: 'San Miguel - 2026' },
  { src: 'DSC_0136.webp',          alt: 'Fotografía DSC0136',      num: '0136',               caption: 'El Emergente', location: 'Bs As, CABA - 2019' },
  { src: 'garibaldi055.webp', alt: 'Fotografía Garibaldi 055', num: '055', clase: 'tall', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'IMG_0097.webp',          alt: 'Fotografía IMG0097',      num: '0097',               caption: 'Sinister Jam', location: 'Bs As, CABA - 2018' },
  { src: 'DSC_1458.webp',          alt: 'Fotografía DSC1458',      num: '1458',               caption: 'Sinister Jam', location: 'Bs As, CABA - 2018' },
  { src: '_CSC1958.webp', alt: 'Fotografía 1958', num: '1958', clase: 'wide', caption: 'Gastronomía' },
  { src: '_CSC9057.webp',          alt: 'Fotografía CSC9057',      num: '9057', clase: 'tall', caption: 'Tributo a Nirvana', location: 'Ramos Mejía - 2025' },
  { src: 'DSC_0242.webp',          alt: 'Fotografía DSC0242',      num: '0242'               },
  { src: 'garibaldi114.webp', alt: 'Fotografía Garibaldi 114', num: '114', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'DSC_0374-Editar-2.webp', alt: 'Fotografía DSC0374',      num: '0374', clase: 'wide', caption: 'El Emergente', location: 'Bs As, CABA - 2019' },
  { src: '_CSC1651.webp',          alt: 'Fotografía CSC1651',      num: '1651',               caption: 'Fiestas de la Cerveza', location: 'Entre Ríos - 2025' },
  { src: 'garibaldi013.webp', alt: 'Fotografía Garibaldi 013', num: '013', clase: 'tall', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'garibaldi110.webp',      alt: 'Fotografía Garibaldi 110',num: '0110',               caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'DSC_0250.webp',          alt: 'Fotografía DSC0250',      num: '0250', clase: 'tall', caption: 'Los 15 de Delfi', location: 'Zona Oeste - 2017' },
  { src: '_CSC1781.webp', alt: 'Fotografía 1781', num: '1781', caption: 'Gastronomía' },
  { src: '_CSC1735.webp',          alt: 'Fotografía CSC1735',      num: '1735',               caption: 'Fiestas de la Cerveza', location: 'Entre Ríos - 2026' },
  { src: 'DSC_0383.webp',          alt: 'Fotografía DSC0383',      num: '0383',               caption: 'Skate Park', location: 'Perú - 2018' },
  { src: '_CSC1776.webp', alt: 'Fotografía 1776', num: '1776', clase: 'tall', caption: 'Gastronomía' },
  { src: 'segundatanda.webp',      alt: 'Fotografía Segunda Tanda',num: 'S·T',  clase: 'wide' },
  { src: '_CSC2131.webp',          alt: 'Fotografía CSC2131',      num: '2131',               caption: 'Sanguccito', location: 'San Miguel - 2026' },
  { src: 'garibaldi136.webp', alt: 'Fotografía Garibaldi 136', num: '136', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: 'DSC_0388.webp',          alt: 'Fotografía DSC0388',      num: '0388',               caption: 'Skate Park', location: 'Perú - 2018' },
  { src: '_CSC5271.webp',          alt: 'Fotografía CSC5271',      num: '5271', clase: 'tall' },
  { src: 'garibaldi051.webp', alt: 'Fotografía Garibaldi 051', num: '051', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: '_CSC2178.webp',          alt: 'Fotografía CSC2178',      num: '2178',               caption: 'Sanguccito', location: 'San Miguel - 2026' },
  { src: 'DSC_0392-Editar.webp',   alt: 'Fotografía DSC0392',      num: '0392', clase: 'wide', caption: 'Skate Park', location: 'Perú - 2018' },
  { src: '_CSC1930.webp', alt: 'Fotografía 1930', num: '1930', caption: 'Gastronomía' },
  { src: '_CSC2188.webp',          alt: 'Fotografía CSC2188',      num: '2188',               caption: 'Sanguccito', location: 'San Miguel - 2026' },
  { src: 'final33.webp',           alt: 'Fotografía Final 33',     num: 'F33'                },
  { src: 'garibaldi019.webp', alt: 'Fotografía Garibaldi 019', num: '019', clase: 'tall', caption: 'Garibaldi', location: 'Bs As, CABA - 2022' },
  { src: '_CSC5698.webp',          alt: 'Fotografía CSC5698',      num: '5698', clase: 'tall' },
  { src: 'DSC_0567.webp',          alt: 'Fotografía DSC0567',      num: '0567'               },
  { src: 'IMG_0582.webp',          alt: 'Fotografía IMG0582',      num: '0582'               },
  { src: '_CSC8493.webp',          alt: 'Fotografía CSC8493',      num: '8493', caption: 'Gastronomía' },
  { src: 'DSC_7568.webp',          alt: 'Fotografía DSC7568',      num: '7568', clase: 'wide', caption: 'Casamiento Ale y Pau', location: 'Bs As, CABA - 2018' },
  { src: '_CSC8699.webp',          alt: 'Fotografía CSC8699',      num: '8699',               caption: 'Fiestas de la Cerveza', location: 'Entre Ríos - 2025' },
  { src: '_CSC8498-6.webp',        alt: 'Fotografía CSC8498',      num: '8498', clase: 'tall', caption: 'Gastronomía', location: 'Ciudadela - 2023' },
  { src: 'DSC_1483.webp',          alt: 'Fotografía DSC1483',      num: '1483',               caption: 'Sinister Jam', location: 'Bs As, CABA - 2018' },
  { src: '_CSC3424-82.webp',       alt: 'Fotografía CSC3424',      num: '3424', clase: 'tall', caption: 'Gastronomía' },
];

function renderGrid() {
  const grid = document.getElementById('galeria-grid');
  grid.innerHTML = fotos.map(({ src, alt, num, clase, caption, location }) => `
    <div class="grid-item${clase ? ' ' + clase : ''}">
      <img src="img/fotos/${src}" alt="${alt}" loading="lazy">
      <div class="grid-overlay">
        ${caption ? `<div class="grid-caption"><span class="grid-caption-title">${caption}</span>${location ? `<span class="grid-caption-location">${location}</span>` : ''}</div>` : ''}
        <span class="grid-num">${num}</span>
      </div>
    </div>
  `).join('');
}

function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '18px';
      cursor.style.height = '18px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px';
      cursor.style.height = '10px';
    });
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.grid-item').forEach((item, i) => {
    item.style.transitionDelay = `${(i % 4) * 70}ms`;
    observer.observe(item);
  });
}

renderGrid();
initCursor();
initScrollReveal();

const currentYear = new Date().getFullYear();
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = currentYear;
const galeriaYearEl = document.getElementById('galeria-year');
if (galeriaYearEl) galeriaYearEl.textContent = currentYear;
