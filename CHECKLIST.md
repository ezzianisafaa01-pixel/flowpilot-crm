
# Checklist du laboratoire FlowPilot

## Installation

- [ ] Le site est publié sur GitHub Pages.
- [ ] `assets/gtm-loader.js` contient mon véritable identifiant GTM.
- [ ] Tag Assistant détecte le conteneur.
- [ ] Le Google tag GA4 fonctionne sur `Initialization – All Pages`.
- [ ] `page_view` apparaît dans GA4 DebugView.

## Scénarios prioritaires

- [ ] `view_pricing` sur `/tarifs.html`
- [ ] `cta_click` avec `Click ID`
- [ ] `file_download` pour le guide ZIP
- [ ] `form_start` à partir de `form_started`
- [ ] `generate_lead` à partir de `form_success`

## Vérification

- [ ] La variable attendue possède la bonne valeur.
- [ ] Le déclencheur est vrai uniquement dans le bon scénario.
- [ ] La balise apparaît dans `Tags Fired`.
- [ ] L’événement apparaît dans GA4 DebugView.
- [ ] Aucun événement n’est envoyé en double.
- [ ] Aucune donnée personnelle n’est transmise.

## UTM

- [ ] `utm_source`
- [ ] `utm_medium`
- [ ] `utm_campaign`
- [ ] `utm_content`
- [ ] `utm_term`
- [ ] Les UTM restent disponibles après navigation vers `demo.html`.
- [ ] Les UTM sont présents dans l’événement `form_success`.
