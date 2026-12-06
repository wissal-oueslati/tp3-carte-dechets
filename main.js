const width = 700;
const height = 650;

const svg = d3.select("#carte")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

// 1. Projection et tracé des départements
const projection = d3.geoConicConformal()
  .center([2.454071, 46.279229])
  .scale(2800)
  .translate([width / 2, height / 2]);

const path = d3.geoPath().projection(projection);

const color = d3.scaleSequential(d3.interpolateGreens);
const tooltip = d3.select("body").append("div")
  .attr("class", "tooltip")
  .style("opacity", 0);

// 2. Chargement du GeoJSON et des données ADEME
Promise.all([
  d3.json("data/departements-version-simplifiee.geojson"),
  d3.csv("data/SINOE14_TonnageDecheterieParTypeDechet.csv")
]).then(function([geojson, data]) {
  // 2. Filtre des déchets DEEE
  const cleanData = data.filter(function(row) {
    return row.L_TYP_REG_DECHET === "DEEE";
  });
  const annees = ["2009", "2011", "2013", "2015", "2017", "2019", "2021"];

  // 2, 3 et 6. Jointure et valeurs numériques pour chaque année
  for (let i = 0; i < geojson.features.length; i++) {
    const codeDept = geojson.features[i].properties.code;
    const valeursParAnnee = {};

    annees.forEach(function(annee) {
      const match = cleanData.find(function(row) {
        return row.C_DEPT === codeDept && row.ANNEE === annee;
      });
      const tonnage = match
        ? parseFloat(match.TONNAGE_T.replace(/\s/g, "").replace(",", "."))
        : NaN;

      valeursParAnnee[annee] = Number.isFinite(tonnage) ? tonnage : 0;
    });

    geojson.features[i].properties.valeursParAnnee = valeursParAnnee;
  }

  // 7. Dessin de la carte pour l'année choisie
  function drawMap(annee) {
    const valeurs = geojson.features
      .map(function(departement) {
        return departement.properties.valeursParAnnee[annee];
      })
      .filter(function(valeur) {
        return valeur > 0;
      });

    const domaine = d3.extent(valeurs);
    color.domain(domaine);
    d3.select("#legende-couleur").style(
      "background",
      "linear-gradient(to right, " + color.interpolator()(0) + ", " + color.interpolator()(1) + ")"
    );
    d3.select("#legende-min").text(d3.format(".0f")(domaine[0]));
    d3.select("#legende-max").text(d3.format(".0f")(domaine[1]));

    svg.selectAll("path")
      .data(geojson.features)
      .join("path")
      .attr("d", path)
      // 5. Info-bulle au survol
      .on("mouseover", function(event, d) {
        tooltip.style("opacity", 1)
          .html("<strong>" + d.properties.nom + "</strong> : " + d.properties.valeursParAnnee[annee] + " t");
      })
      .on("mousemove", function(event) {
        tooltip.style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 15) + "px");
      })
      .on("mouseout", function() {
        tooltip.style("opacity", 0);
      })
      .attr("stroke", "#fff")
      .attr("stroke-width", 0.7)
      .transition()
      .duration(400)
      .attr("fill", function(departement) {
        const valeur = departement.properties.valeursParAnnee[annee];
        return valeur > 0 ? color(valeur) : "#ccc";
      });
  }

  drawMap("2011");

  // 8. Changement d'année avec le curseur
  d3.select("#slider").on("input", function() {
    const annee = annees[this.value];
    d3.select("#annee-label").text(annee);
    drawMap(annee);
  });
});