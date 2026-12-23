// Calculation helpers for trip emissions and transport comparisons.
var Calculator = {
  calculate: function(distanceKm, transportMode) {
    var distance = Number(distanceKm);
    var emissionFactor = CONFIG.EMISSION_FACTORS[transportMode];

    if (!Number.isFinite(distance) || distance <= 0) {
      throw new Error("Informe uma distância maior que zero.");
    }

    if (typeof emissionFactor !== "number") {
      throw new Error("Selecione um meio de transporte válido.");
    }

    return {
      distanceKm: distance,
      transportMode: transportMode,
      emissionKg: distance * emissionFactor
    };
  },

  compare: function(distanceKm) {
    return Object.keys(CONFIG.TRANSPORT_MODES).map(function(mode) {
      return Calculator.calculate(distanceKm, mode);
    });
  }
};
