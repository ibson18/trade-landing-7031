# trade-landing-7031

Page vitrine (site statique) pour une activité de **sourcing & logistique Chine–Afrique**.
Aucune étape de build : HTML5, CSS3 moderne (variables, responsive) et JavaScript vanilla.

## Fonctionnalités

- 🌗 **Thème sombre / clair** — persisté dans `localStorage`, respecte `prefers-color-scheme`
- 🌐 **Sélecteur de langue FR / EN** — dictionnaire dans `js/app.js` (constante `I18N`)
- 💱 **Multi-devises FCFA (XOF) / USD / RMB (CNY)** — taux statiques éditables, **aucune clé API**
- 📨 **Formulaire de demande de devis** — validation native puis ouverture de la messagerie via `mailto:` (aucun backend requis)
- 📱 **Responsive** — menu mobile, grilles adaptatives
- 🚀 **Déploiement automatique sur GitHub Pages** à chaque push sur `main`

## Arborescence

```
trade-landing-7031/
├── .github/
│   └── workflows/
│       └── deploy.yml      # Déploiement GitHub Pages
├── css/
│   └── style.css           # Variables CSS, thèmes, responsive
├── js/
│   └── app.js              # Thème, i18n, devises, formulaire
├── index.html
└── README.md
```

## Lancer en local

Ouvrez simplement `index.html` dans un navigateur, ou servez le dossier :

```bash
npx serve .
```

## Personnalisation

| Quoi                       | Où                                                          |
| -------------------------- | ----------------------------------------------------------- |
| Textes FR / EN             | constante `I18N` dans `js/app.js`                           |
| Taux de change             | constante `FX_RATES` dans `js/app.js`                       |
| Prix (base USD)            | attributs `data-price-usd` dans `index.html`                |
| E-mail du formulaire       | attribut `data-mailto` du `<form id="quoteForm">`           |
| Couleurs / thème           | variables CSS en haut de `css/style.css`                    |

> Pour un formulaire avec réception d'e-mails sans serveur (Formspree, Web3Forms…),
> remplacez le `mailto:` par un `fetch()` vers votre endpoint — stockez la clé
> côté service, **jamais dans ce dépôt**.

## Déploiement GitHub Pages

Le workflow `.github/workflows/deploy.yml` publie le site à chaque push sur `main`.

1. Créez le dépôt et poussez le code.
2. Dans **Settings → Pages**, choisissez **Source : GitHub Actions**.
3. Le site est disponible sur `https://<votre-compte>.github.io/trade-landing-7031/`.

## Sécurité

Aucun secret, token ou clé API n'est présent dans ce dépôt. Les taux de change sont
des constantes statiques à mettre à jour manuellement.

## Licence

MIT — libre d'utilisation et de modification.
