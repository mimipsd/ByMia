const PINTEREST_SVG = `<svg class="p-icon" viewBox="0 0 24 24" width="15" height="15"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>`;

const pages = [
  { href: '/',        label: 'Accueil' },
  { href: '/blog',    label: 'Blog' },
  { href: '/coups',   label: 'Coups de cœur' },
  { href: '/apropos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
];

function buildNav() {
  const current = location.pathname.replace(/\/$/, '') || '/';
  const links = pages.map(p =>
    `<a href="${p.href}" class="${current === p.href ? 'active' : ''}">${p.label}</a>`
  ).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <nav id="main-nav">
      <a href="/" class="nav-logo">By<span>Mia</span></a>
      <div class="nav-links">${links}</div>
      <a href="https://fr.pinterest.com/miakks_/" target="_blank" class="nav-pinterest">
        ${PINTEREST_SVG} Pinterest
      </a>
      <button class="burger" onclick="toggleMenu()" id="burger">
        <span></span><span></span><span></span>
      </button>
    </nav>
    <div class="mobile-menu" id="mobile-menu">
      ${pages.map(p => `<a href="${p.href}">${p.label}</a>`).join('')}
      <a href="https://fr.pinterest.com/miakks_/" target="_blank">Pinterest ↗</a>
    </div>
  `);

  window.addEventListener('scroll', () => {
    document.getElementById('main-nav').classList.toggle('scrolled', window.scrollY > 40);
  });
}

function buildFooter() {
  document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <div class="footer-top">
        <div class="footer-logo-block">
          <a href="/" class="logo">By<span>Mia</span></a>
          <p>Mode minimaliste, tenues intemporelles et style au quotidien — par Mia, depuis Paris.</p>
        </div>
        <div class="footer-col">
          <h4>Navigation</h4>
          <ul>
            ${pages.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join('')}
          </ul>
        </div>
        <div class="footer-col">
          <h4>Catégories</h4>
          <ul>
            <li><a href="/blog">Tenues du jour</a></li>
            <li><a href="/blog">Capsule wardrobe</a></li>
            <li><a href="/blog">Conseils style</a></li>
            <li><a href="/coups">Mes sélections</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Légal</h4>
          <ul>
            <li><a href="#">Mentions légales</a></li>
            <li><a href="#">Politique de cookies</a></li>
            <li><a href="#">Liens affiliés</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 ByMia — Tous droits réservés.</span>
        <div class="footer-social">
          <a href="https://fr.pinterest.com/miakks_/" target="_blank">Pinterest</a>
          <a href="#">Instagram</a>
        </div>
      </div>
    </footer>
  `);
}

document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  buildFooter();
});

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}