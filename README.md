# TP3 – Visualisation des déchets en déchèterie (D3.js v7)

TP sur l'évolution des tonnages de déchets en déchèterie par département.
**Étape actuelle :** carte choroplèthe des tonnages DEEE avec info-bulle et
valeurs structurées par année, avec curseur temporel pour naviguer entre
2009 et 2021.

## Arborescence

```
.
├── index.html
├── style.css
├── main.js
└── data/
    ├── dechets.csv                              ← export ADEME (à télécharger)
    └── departements-version-simplifiee.geojson  ← fond de carte (à télécharger)
```

## Données à placer dans `data/`

1. **Fond de carte** : `departements-version-simplifiee.geojson` du dépôt
   GitHub `gregoiredavid/france-geojson` (propriétés `code` et `nom`).
2. **Données ADEME** : le jeu « tonnages de déchets en déchèterie par département »
   donné dans l'énoncé, exporté en CSV et renommé `dechets.csv`.
   Colonnes utilisées : `ANNEE`, `DEPARTEMENT`, `L_TYP_REG_DECHET`, `TONNAGE_T`.

## Lancer en local

Les navigateurs bloquent `d3.csv` / `d3.json` en `file://`, il faut un serveur :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

(ou l'extension « Live Server » de VS Code)

## Hébergement (GitHub Pages)

Pousser le dépôt sur GitHub → *Settings* → *Pages* → *Deploy from a branch* →
`main` / `(root)`. La page est servie sur `https://<utilisateur>.github.io/<depot>/`.
Sur GitLab, utiliser GitLab Pages avec un `.gitlab-ci.yml` qui copie les fichiers dans `public/`.

## Avancement

- [x] 1. Charger et afficher le fond de carte avec `d3.geoConicConformal()`.
- [x] 2. Charger les données ADEME et les joindre aux départements pour 2011.
- [x] 3. Convertir les tonnages en nombres.
- [x] 4. Calculer le domaine de l'échelle de couleurs.
- [x] 5. Ajouter une info-bulle.
- [x] 6. Structurer les valeurs pour toutes les années.
- [x] 7. Créer `drawMap(annee)`.
- [x] 8. Ajouter le curseur temporel.
