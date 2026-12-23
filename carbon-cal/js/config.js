// Shared emission, transport, carbon-credit, and form configuration.
var CONFIG = {
  EMISSION_FACTORS: {
    bicycle: 0,
    car: 0.12,
    bus: 0.089,
    truck: 0.96
  },

  TRANSPORT_MODES: {
    bicycle: { label: "Bicicleta", icon: "🚲", color: "#10b981" },
    car: { label: "Carro", icon: "🚗", color: "#3b82f6" },
    bus: { label: "Ônibus", icon: "🚌", color: "#f59e0b" },
    truck: { label: "Caminhão", icon: "🚚", color: "#ef4444" }
  },

  CARBON_CREDIT: {
    KG_PER_CREDIT: 1000,
    PRICE_MIN_BRL: 50,
    PRICE_MAX_BRL: 150
  },

  populateDatalist: function() {
    if (typeof RoutesDB === "undefined") {
      throw new Error("RoutesDB must be loaded before populating the cities list.");
    }

    var datalist = document.getElementById("cities-list");
    if (!datalist) {
      throw new Error("Required datalist element #cities-list was not found.");
    }

    datalist.replaceChildren();

    RoutesDB.getAllCities().forEach(function(city) {
      var option = document.createElement("option");
      option.value = city;
      datalist.appendChild(option);
    });
  },

  setupDistanceAutofill: function() {
    if (typeof RoutesDB === "undefined") {
      throw new Error("RoutesDB must be loaded before setting up distance autofill.");
    }

    var originInput = document.getElementById("origin");
    var destinationInput = document.getElementById("destination");
    var distanceInput = document.getElementById("distance");
    var manualCheckbox = document.getElementById("manual-distance");
    var helperText = document.getElementById("distance-help");

    if (!originInput || !destinationInput || !distanceInput || !manualCheckbox || !helperText) {
      throw new Error("Distance autofill requires #origin, #destination, #distance, #manual-distance, and #distance-help.");
    }

    var setHelperText = function(message, color) {
      helperText.textContent = message;
      helperText.style.color = color;
    };

    var updateDistance = function() {
      if (manualCheckbox.checked) {
        distanceInput.readOnly = false;
        return;
      }

      distanceInput.readOnly = true;
      var origin = originInput.value.trim();
      var destination = destinationInput.value.trim();

      if (!origin || !destination) {
        distanceInput.value = "";
        setHelperText("A distância será preenchida automaticamente", "#6b7280");
        return;
      }

      var distance = RoutesDB.findDistance(origin, destination);
      if (distance !== null) {
        distanceInput.value = distance;
        setHelperText("Distância encontrada e preenchida automaticamente.", "#059669");
      } else {
        distanceInput.value = "";
        setHelperText("Rota não encontrada. Marque a opção para inserir a distância manualmente.", "#f59e0b");
      }
    };

    originInput.addEventListener("change", updateDistance);
    destinationInput.addEventListener("change", updateDistance);

    manualCheckbox.addEventListener("change", function() {
      if (manualCheckbox.checked) {
        distanceInput.readOnly = false;
        setHelperText("Insira a distância da viagem em quilômetros.", "#6b7280");
        distanceInput.focus();
        return;
      }

      updateDistance();
    });
  }
};
