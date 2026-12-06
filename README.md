# TP3 – Visualisation des déchets en déchèterie (D3.js v7)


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

1. **Fond de carte** : `departements-version-simplifiee.geojson` 
2. **Données ADEME** : le jeu « tonnages de déchets en déchèterie par département » `dechets.csv`.
  

## Hébergement (GitHub Pages)

lien web: https://wissal-oueslati.github.io/tp3-carte-dechets/

## Avancement

- [x] 1. Charger et afficher le fond de carte avec `d3.geoConicConformal()`.
- [x] 2. Charger les données ADEME et les joindre aux départements pour 2011.
- [x] 3. Convertir les tonnages en nombres.
- [x] 4. Calculer le domaine de l'échelle de couleurs.
- [x] 5. Ajouter une info-bulle.
- [x] 6. Structurer les valeurs pour toutes les années.
- [x] 7. Créer `drawMap(annee)`.
- [x] 8. Ajouter le curseur temporel.
