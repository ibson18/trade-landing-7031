/* ============================================================
   SinoAfri Trade — js/app.js
   Thème sombre/clair · i18n FR/EN · multi-devises · formulaire
   Aucune dépendance, aucune clé API.
   ============================================================ */
'use strict';

/* ---------- Utilitaires ---------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ---------- 1. Internationalisation (FR par défaut) ---------- */
const I18N = {
  fr: {
    'nav.services': 'Services',
    'nav.pricing': 'Tarifs',
    'nav.contact': 'Contact',
    'controls.currency': 'Devise',
    'hero.eyebrow': 'Guangzhou · Yiwu · Abidjan · Dakar · Douala',
    'hero.title': 'Votre pont commercial entre la Chine et l’Afrique',
    'hero.subtitle': 'Sourcing, contrôle qualité, consolidation et fret maritime ou aérien — de l’usine chinoise jusqu’à votre entrepôt africain.',
    'hero.cta1': 'Demander un devis',
    'hero.cta2': 'Découvrir nos services',
    'stats.s1': 'Conteneurs expédiés',
    'stats.s2': 'Pays desservis',
    'stats.s3': 'Clients satisfaits',
    'services.title': 'Nos services',
    'services.subtitle': 'Une chaîne complète, un seul interlocuteur.',
    's1.title': 'Sourcing & négociation',
    's1.desc': 'Identification d’usines fiables (Alibaba, 1688, Canton Fair), négociation des prix et des quantités minimales.',
    's2.title': 'Contrôle qualité',
    's2.desc': 'Inspection avant expédition, rapports photo/vidéo et vérification de conformité à vos échantillons.',
    's3.title': 'Fret maritime & aérien',
    's3.desc': 'Groupage (LCL) ou conteneur complet (FCL), avec suivi de votre cargaison à chaque étape.',
    's4.title': 'Dédouanement & livraison',
    's4.desc': 'Formalités douanières, certificats et livraison finale jusqu’à votre entrepôt ou votre boutique.',
    'pricing.title': 'Tarifs indicatifs',
    'pricing.subtitle': 'Affichés instantanément dans la devise de votre choix.',
    'p1.name': 'Groupage (LCL)',
    'p1.per': '/ m³',
    'p1.f1': 'Consolidation à Guangzhou',
    'p1.f2': 'Délai 35–45 jours',
    'p1.f3': 'Suivi en ligne',
    'p2.name': 'Conteneur 20′',
    'p2.per': '/ conteneur',
    'p2.f1': 'Dédouanement inclus',
    'p2.f2': 'Délai 30–40 jours',
    'p2.f3': 'Assurance cargaison',
    'p3.name': 'Conteneur 40′ HQ',
    'p3.per': '/ conteneur',
    'p3.f1': 'Priorité de chargement',
    'p3.f2': 'Délai 30–40 jours',
    'p3.f3': 'Livraison porte-à-porte',
    'pricing.cta': 'Choisir cette formule',
    'pricing.note': 'Taux indicatifs : 1 USD ≈ 600 FCFA ≈ 7,2 RMB. Hors droits de douane et taxes locales.',
    'contact.title': 'Demander un devis',
    'contact.subtitle': 'Décrivez votre besoin : réponse sous 24 h ouvrées.',
    'form.name': 'Nom complet',
    'form.email': 'E-mail',
    'form.country': 'Pays de livraison',
    'form.volume': 'Volume estimé (m³ ou conteneurs)',
    'form.message': 'Votre besoin',
    'form.submit': 'Envoyer la demande',
    'form.success': 'Votre messagerie va s’ouvrir avec la demande pré-remplie. Merci !',
    'form.name.ph': 'Votre nom',
    'form.email.ph': 'vous@exemple.com',
    'form.country.ph': 'Ex. : Côte d’Ivoire',
    'form.volume.ph': 'Ex. : 12 m³',
    'form.message.ph': 'Décrivez les produits, quantités, délais…',
    'footer.text': 'Sourcing & logistique Chine–Afrique.',
    'footer.top': 'Haut de page'
  },
  en: {
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',
    'controls.currency': 'Currency',
    'hero.eyebrow': 'Guangzhou · Yiwu · Abidjan · Dakar · Douala',
    'hero.title': 'Your trade bridge between China and Africa',
    'hero.subtitle': 'Sourcing, quality control, consolidation and sea or air freight — from the Chinese factory to your African warehouse.',
    'hero.cta1': 'Request a quote',
    'hero.cta2': 'Explore our services',
    'stats.s1': 'Containers shipped',
    'stats.s2': 'Countries served',
    'stats.s3': 'Satisfied clients',
    'services.title': 'Our services',
    'services.subtitle': 'A complete chain, a single point of contact.',
    's1.title': 'Sourcing & negotiation',
    's1.desc': 'Finding reliable factories (Alibaba, 1688, Canton Fair), negotiating prices and minimum order quantities.',
    's2.title': 'Quality control',
    's2.desc': 'Pre-shipment inspection, photo/video reports and conformity checks against your samples.',
    's3.title': 'Sea & air freight',
    's3.desc': 'Groupage (LCL) or full container (FCL), with tracking at every step.',
    's4.title': 'Customs & delivery',
    's4.desc': 'Customs clearance, certificates and final delivery to your warehouse or shop.',
    'pricing.title': 'Indicative pricing',
    'pricing.subtitle': 'Displayed instantly in the currency of your choice.',
    'p1.name': 'Groupage (LCL)',
    'p1.per': '/ m³',
    'p1.f1': 'Consolidation in Guangzhou',
    'p1.f2': '35–45 day lead time',
    'p1.f3': 'Online tracking',
    'p2.name': '20′ container',
    'p2.per': '/ container',
    'p2.f1': 'Customs clearance included',
    'p2.f2': '30–40 day lead time',
    'p2.f3': 'Cargo insurance',
    'p3.name': '40′ HQ container',
    'p3.per': '/ container',
    'p3.f1': 'Loading priority',
    'p3.f2': '30–40 day lead time',
    'p3.f3': 'Door-to-door delivery',
    'pricing.cta': 'Choose this plan',
    'pricing.note': 'Indicative rates: 1 USD ≈ 600 FCFA ≈ 7.2 RMB. Excluding customs duties and local taxes.',
    'contact.title': 'Request a quote',
    'contact.subtitle': 'Describe your needs: reply within 24 business hours.',
    'form.name': 'Full name',
    'form.email': 'E-mail',
    'form.country': 'Delivery country',
    'form.volume': 'Estimated volume (m³ or containers)',
    'form.message': 'Your needs',
    'form.submit': 'Send request',
    'form.success': 'Your mail app will open with the pre-filled request. Thank you!',
    'form.name.ph': 'Your name',
    'form.email.ph': 'you@example.com',
    'form.country.ph': 'E.g. Ivory Coast',
    'form.volume.ph': 'E.g. 12 m³',
    'form.message.ph': 'Describe products, quantities, deadlines…',
    'footer.text': 'China–Africa sourcing & logistics.',
    'footer.top': 'Back to top'
  }
};
let currentLang = 'fr';

function setLang(lang) {
  const dict = I18N[lang] || I18N.fr;
  currentLang = lang;
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  $$('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (dict[key]) el.placeholder = dict[key];
  });
  localStorage.setItem('sat-lang', lang);
  $('#langSelect').value = lang;
}

/* ---------- 2. Multi-devises ----------
   Taux STATIQUES et éditables (base USD) — aucune API externe,
   donc aucune clé à gérer. Mettez-les à jour ici si besoin. */
const FX_RATES = { USD: 1, XOF: 600, CNY: 7.2 };
const CURRENCY_FMT = {
  USD: { locale: 'en-US', currency: 'USD' },
  XOF: { locale: 'fr-FR', currency: 'XOF' },
  CNY: { locale: 'zh-CN', currency: 'CNY' }
};

function setCurrency(code) {
  const cfg = CURRENCY_FMT[code] || CURRENCY_FMT.XOF;
  const fmt = new Intl.NumberFormat(cfg.locale, {
    style: 'currency', currency: cfg.currency, maximumFractionDigits: 0
  });
  $$('[data-price-usd]').forEach(el => {
    const usd = Number(el.dataset.priceUsd);
    el.textContent = fmt.format(usd * (FX_RATES[code] || 1));
  });
  localStorage.setItem('sat-currency', code);
  $('#currencySelect').value = code;
}

/* ---------- 3. Thème sombre / clair ---------- */
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = $('#themeToggle');
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  btn.setAttribute('aria-label', theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre');
  localStorage.setItem('sat-theme', theme);
}

/* ---------- Initialisation ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Thème : choix stocké, sinon préférence système
  const storedTheme = localStorage.getItem('sat-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(storedTheme || (prefersDark ? 'dark' : 'light'));
  $('#themeToggle').addEventListener('click', () =>
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  // Langue et devise persistées
  setLang(localStorage.getItem('sat-lang') || 'fr');
  setCurrency(localStorage.getItem('sat-currency') || 'XOF');
  $('#langSelect').addEventListener('change', e => setLang(e.target.value));
  $('#currencySelect').addEventListener('change', e => setCurrency(e.target.value));

  // Menu mobile
  const navToggle = $('#navToggle');
  const mainNav = $('#mainNav');
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  $$('a', mainNav).forEach(a => a.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  // Formulaire de devis : validation native + ouverture de la messagerie (mailto)
  const form = $('#quoteForm');
  const status = $('#formStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    const subject = `Demande de devis / Quote request — ${data.name}`;
    const body = [
      `Nom / Name: ${data.name}`,
      `E-mail: ${data.email}`,
      `Pays / Country: ${data.country}`,
      `Volume: ${data.volume || '—'}`,
      '',
      data.message
    ].join('\n');
    window.location.href =
      `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = I18N[currentLang]['form.success'];
    status.className = 'form-status success';
    form.reset();
  });

  // Année du pied de page
  $('#year').textContent = new Date().getFullYear();
});
