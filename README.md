
# FlowPilot CRM — laboratoire GTM & GA4

FlowPilot CRM est une entreprise B2B fictive. Ce mini-site a été conçu pour pratiquer :

- Google Tag Manager ;
- Google Analytics 4 ;
- les variables, déclencheurs et balises ;
- les événements automatiques et personnalisés ;
- les clics sur CTA ;
- la page Tarifs ;
- le téléchargement d’une ressource ;
- la vidéo YouTube ;
- le début et le succès d’un formulaire ;
- la data layer ;
- les paramètres UTM ;
- la page de remerciement ;
- le debugging avec GTM Preview et GA4 DebugView.

## 1. Publier le site avec GitHub Pages

1. Crée un compte GitHub si nécessaire.
2. Sur GitHub, clique sur **New repository**.
3. Nomme le dépôt `flowpilot-crm`.
4. Choisis **Public**.
5. Crée le dépôt.
6. Décompresse le fichier ZIP fourni.
7. Dans le dépôt GitHub, clique sur **Add file > Upload files**.
8. Dépose tous les fichiers et dossiers du projet, sans ajouter un dossier parent supplémentaire.
9. Valide avec **Commit changes**.
10. Ouvre **Settings > Pages**.
11. Dans **Build and deployment**, choisis :
    - Source : `Deploy from a branch`
    - Branch : `main`
    - Folder : `/ (root)`
12. Enregistre.

Ton adresse ressemblera à :

`https://TON-UTILISATEUR.github.io/flowpilot-crm/`

## 2. Ajouter ton identifiant GTM

Crée un conteneur Web dans Google Tag Manager.

Tu obtiendras un identifiant de type :

`GTM-ABC1234`

Dans GitHub, ouvre :

`assets/gtm-loader.js`

Remplace :

`GTM-XXXXXXX`

par ton véritable identifiant, puis enregistre la modification.

Le loader est centralisé : tu ne modifies l’identifiant qu’une seule fois.

> Pour un vrai site en production, il faut utiliser les snippets officiels GTM
> fournis par Google dans le `<head>` et juste après l’ouverture du `<body>`.
> Le loader centralisé ici simplifie uniquement ton laboratoire.

## 3. Créer GA4

1. Crée une propriété GA4 de test.
2. Ajoute un flux de données Web avec l’URL GitHub Pages.
3. Copie l’identifiant de mesure `G-XXXXXXXXXX`.
4. Dans GTM, crée une balise **Google tag** avec cet identifiant.
5. Utilise le déclencheur **Initialization – All Pages**.
6. Lance le mode Preview.
7. Vérifie ensuite GA4 DebugView et Temps réel.

## 4. Scénarios présents

### Page Tarifs

URL : `tarifs.html`

Exercice :

- Variable : `Page Path`
- Déclencheur : Page View, `Page Path contient /tarifs.html`
- Événement GA4 : `view_pricing`

### CTA

Identifiants disponibles :

- `cta-demo-hero`
- `cta-pricing-hero`
- `cta-demo-bottom`
- `nav-demo-cta`
- `pricing-starter-cta`
- `pricing-growth-cta`
- `pricing-scale-cta`

Exercice :

- Variable : `Click ID`
- Déclencheur : clic sur un ID précis
- Événement : `cta_click`
- Paramètres suggérés : `cta_name`, `cta_location`

### Téléchargement

Identifiant : `download-guide`

Fichier : `downloads/guide-pipeline-b2b.zip`

Le site pousse aussi :

```js
{
  event: "resource_click",
  resource_name: "guide-pipeline-b2b",
  resource_type: "guide_zip",
  funnel_stage: "consideration"
}
```

Vérifie d’abord si GA4 Enhanced Measurement génère déjà `file_download`.

### Vidéo

Identifiant iframe : `product-video`

Vidéo YouTube avec `enablejsapi=1`.

Teste :

- `video_start`
- `video_progress`
- `video_complete`

Vérifie d’abord la mesure améliorée GA4 avant de créer une balise personnalisée.

### Formulaire commencé

Dès le premier focus dans le formulaire, le site pousse :

```js
{
  event: "form_started",
  form_type: "demo_request",
  form_name: "main_demo_form",
  form_location: "demo_page"
}
```

Exercice GTM :

- Déclencheur : Custom Event `form_started`
- Balise GA4 : `form_start`

### Erreur de formulaire

Si le formulaire est invalide, le site pousse :

```js
{
  event: "form_error",
  form_type: "demo_request",
  error_type: "validation_error"
}
```

### Formulaire réussi

Après une validation réussie, le site pousse :

```js
{
  event: "form_success",
  form_type: "demo_request",
  form_name: "main_demo_form",
  lead_type: "demo",
  company_size: "11_50",
  role_level: "manager",
  utm_source: "...",
  utm_medium: "...",
  utm_campaign: "...",
  utm_content: "...",
  utm_term: "..."
}
```

Aucune donnée personnelle n’est poussée dans la data layer.

Exercice GTM :

- Variables de couche de données :
  - `form_type`
  - `form_name`
  - `lead_type`
  - `company_size`
  - `role_level`
- Déclencheur : Custom Event `form_success`
- Balise GA4 : `generate_lead`
- Événement clé : oui

### Page de remerciement

URL : `merci-demo.html`

Exercice alternatif :

- Variable : `Page Path`
- Déclencheur : Page View, `Page Path contient /merci-demo.html`
- Balise GA4 : `generate_lead`

Attention : ne garde pas simultanément la méthode `form_success` et la page de remerciement pour la même conversion, sinon tu risques un doublon.

## 5. Tester les UTM

Ouvre le site avec une URL comme :

`https://TON-UTILISATEUR.github.io/flowpilot-crm/?utm_source=linkedin&utm_medium=paid_social&utm_campaign=crm_industrie&utm_content=video_demo`

Le site conserve ces paramètres dans `sessionStorage` et les ajoute aux événements de formulaire.

Il peuple aussi des champs cachés dans le formulaire.

## 6. Ordre conseillé des exercices

1. Installer GTM.
2. Installer GA4 via le Google tag.
3. Vérifier `page_view`.
4. Créer `view_pricing`.
5. Créer `cta_click`.
6. Vérifier `file_download`.
7. Vérifier les événements vidéo.
8. Créer `form_start` à partir de `form_started`.
9. Créer `generate_lead` à partir de `form_success`.
10. Comparer avec le déclencheur sur `merci-demo.html`.
11. Tester les UTM.
12. Ajouter ensuite le consentement.

## 7. Règle de confidentialité

Ne transmets jamais à GA4 :

- prénom ;
- nom ;
- e-mail ;
- téléphone ;
- contenu libre d’un message.

Le site pousse uniquement des catégories non directement identifiantes utiles à la formation.
