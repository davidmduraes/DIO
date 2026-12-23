// DOM rendering for the calculator results.
var UI = {
  showError: function(message) {
    var error = document.getElementById("calculator-error");
    error.textContent = message;
    error.classList.remove("hidden");
  },

  clearError: function() {
    var error = document.getElementById("calculator-error");
    error.textContent = "";
    error.classList.add("hidden");
  },

  clearResults: function() {
    ["results", "comparison", "carbon-credits"].forEach(function(id) {
      var section = document.getElementById(id);
      section.classList.add("hidden");
      section.querySelector("div").replaceChildren();
    });
  },

  setLoading: function(isLoading) {
    var button = document.querySelector(".calculator-form__submit");
    var spinner = button.querySelector(".calculator-form__submit-spinner");
    var label = button.querySelector(".calculator-form__submit-label");

    button.disabled = isLoading;
    button.setAttribute("aria-busy", String(isLoading));
    spinner.classList.toggle("hidden", !isLoading);
    label.textContent = isLoading ? "Calculando..." : "Calcular Emissão";
  },

  renderResults: function(result, comparisons, route) {
    var resultsSection = document.getElementById("results");
    var resultsContent = document.getElementById("results-content");
    var comparisonSection = document.getElementById("comparison");
    var comparisonContent = document.getElementById("comparison-content");
    var creditsSection = document.getElementById("carbon-credits");
    var creditsContent = document.getElementById("carbon-credits-content");
    var selectedMode = CONFIG.TRANSPORT_MODES[result.transportMode];

    resultsContent.replaceChildren();
    comparisonContent.replaceChildren();
    creditsContent.replaceChildren();

    var resultGrid = document.createElement("div");
    resultGrid.className = "results__grid";
    [
      {
        icon: "🗺️",
        label: "Rota",
        value: route.origin + " → " + route.destination,
        className: "results__value--route"
      },
      {
        icon: "📏",
        label: "Distância",
        value: result.distanceKm.toLocaleString("pt-BR") + " km"
      },
      {
        icon: "🌿",
        label: "Emissão de CO₂",
        value: result.emissionKg.toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) + " kg",
        className: "results__value--highlight"
      },
      {
        icon: selectedMode.icon,
        label: "Meio de transporte",
        value: selectedMode.label
      }
    ].forEach(function(metric) {
      var card = document.createElement("article");
      var icon = document.createElement("span");
      var label = document.createElement("span");
      var value = document.createElement("strong");

      card.className = "results__card";
      icon.className = "results__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = metric.icon;
      label.className = "results__label";
      label.textContent = metric.label;
      value.className = "results__value" + (metric.className ? " " + metric.className : "");
      value.textContent = metric.value;
      card.append(icon, label, value);
      resultGrid.appendChild(card);
    });
    resultsContent.appendChild(resultGrid);

    var carEmission = comparisons.find(function(item) {
      return item.transportMode === "car";
    }).emissionKg;
    var maximumEmission = Math.max.apply(null, comparisons.map(function(item) {
      return item.emissionKg;
    }));
    comparisons.forEach(function(comparison) {
      var mode = CONFIG.TRANSPORT_MODES[comparison.transportMode];
      var card = document.createElement("article");
      var heading = document.createElement("div");
      var icon = document.createElement("span");
      var name = document.createElement("strong");
      var selected = document.createElement("span");
      var metrics = document.createElement("div");
      var emissionMetric = document.createElement("div");
      var emissionLabel = document.createElement("span");
      var emissionValue = document.createElement("strong");
      var ratioMetric = document.createElement("div");
      var ratioLabel = document.createElement("span");
      var ratioValue = document.createElement("strong");
      var track = document.createElement("div");
      var bar = document.createElement("span");
      var ratio = carEmission === 0 ? 0 : comparison.emissionKg / carEmission * 100;
      var barWidth = maximumEmission === 0 ? 0 : comparison.emissionKg / maximumEmission * 100;

      card.className = "comparison__item";
      if (comparison.transportMode === result.transportMode) {
        card.classList.add("comparison__item--selected");
      }
      heading.className = "comparison__heading";
      icon.className = "comparison__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = mode.icon;
      name.className = "comparison__name";
      name.textContent = mode.label;
      selected.className = "comparison__selected";
      selected.textContent = "Selecionado";
      selected.classList.toggle("hidden", comparison.transportMode !== result.transportMode);
      heading.append(icon, name, selected);

      metrics.className = "comparison__metrics";
      emissionMetric.className = "comparison__metric";
      emissionLabel.className = "comparison__label";
      emissionLabel.textContent = "Emissão";
      emissionValue.textContent = comparison.emissionKg.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }) + " kg CO₂";
      emissionMetric.append(emissionLabel, emissionValue);
      ratioMetric.className = "comparison__metric";
      ratioLabel.className = "comparison__label";
      ratioLabel.textContent = "Vs. carro";
      ratioValue.textContent = ratio.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }) + "%";
      ratioMetric.append(ratioLabel, ratioValue);
      metrics.append(emissionMetric, ratioMetric);

      track.className = "comparison__track";
      track.setAttribute("role", "meter");
      track.setAttribute("aria-label", "Emissão relativa entre os meios de transporte");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", barWidth.toFixed(0));
      bar.className = "comparison__bar";
      bar.style.width = barWidth + "%";
      bar.style.backgroundColor = mode.color;
      track.appendChild(bar);
      card.append(heading, metrics, track);
      comparisonContent.appendChild(card);
    });
    var tip = document.createElement("p");
    tip.className = "comparison__tip";
    tip.textContent = "💡 Dica: escolher meios de transporte mais sustentáveis ajuda a reduzir significativamente as emissões de CO₂ e contribui para um planeta mais saudável!";
    comparisonContent.appendChild(tip);

    var creditCount = result.emissionKg / CONFIG.CARBON_CREDIT.KG_PER_CREDIT;
    var minimumCost = creditCount * CONFIG.CARBON_CREDIT.PRICE_MIN_BRL;
    var maximumCost = creditCount * CONFIG.CARBON_CREDIT.PRICE_MAX_BRL;
    var estimatedCost = (minimumCost + maximumCost) / 2;
    var formatCurrency = function(value) {
      return value.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    };
    var creditSummary = document.createElement("article");
    var costSummary = document.createElement("article");
    var creditIcon = document.createElement("span");
    var costIcon = document.createElement("span");
    var creditLabel = document.createElement("span");
    var costLabel = document.createElement("span");
    var creditText = document.createElement("strong");
    var costText = document.createElement("strong");
    var creditUnitText = document.createElement("small");
    var costRangeText = document.createElement("small");
    var creditsGrid = document.createElement("div");
    var explanation = document.createElement("div");
    var explanationTitle = document.createElement("strong");
    var explanationText = document.createElement("p");

    creditsGrid.className = "carbon-credits__grid";
    creditSummary.className = "carbon-credits__card";
    costSummary.className = "carbon-credits__card";
    creditIcon.className = "carbon-credits__icon";
    creditIcon.setAttribute("aria-hidden", "true");
    creditIcon.textContent = "🌳";
    costIcon.className = "carbon-credits__icon";
    costIcon.setAttribute("aria-hidden", "true");
    costIcon.textContent = "💰";
    creditLabel.className = "carbon-credits__label";
    creditLabel.textContent = "Créditos necessários";
    costLabel.className = "carbon-credits__label";
    costLabel.textContent = "Custo estimado";
    creditText.className = "carbon-credits__value";
    costText.className = "carbon-credits__value";
    creditText.textContent = creditCount.toLocaleString("pt-BR", {
      minimumFractionDigits: 4,
      maximumFractionDigits: 4
    });
    costText.textContent = "R$ " + formatCurrency(estimatedCost);
    creditUnitText.textContent = "1 crédito = " +
      CONFIG.CARBON_CREDIT.KG_PER_CREDIT.toLocaleString("pt-BR") + " kg de CO₂.";
    costRangeText.textContent = "Variação: R$ " + formatCurrency(minimumCost) +
      " - R$ " + formatCurrency(maximumCost) + ".";
    creditSummary.append(creditIcon, creditLabel, creditText, creditUnitText);
    costSummary.append(costIcon, costLabel, costText, costRangeText);
    creditsGrid.append(creditSummary, costSummary);
    explanation.className = "carbon-credits__explanation";
    explanationTitle.textContent = "O que são Créditos de Carbono?";
    explanationText.textContent = "Créditos de carbono são certificados que representam a redução de uma tonelada de CO₂ da atmosfera. Ao comprar créditos, você compensa suas emissões financiando projetos de preservação ambiental, reflorestamento e energia renovável.";
    explanation.append(explanationTitle, explanationText);
    creditsContent.append(creditsGrid, explanation);

    resultsSection.classList.remove("hidden");
    comparisonSection.classList.remove("hidden");
    creditsSection.classList.remove("hidden");
  }
};
