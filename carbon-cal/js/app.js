// Connect the form, configuration, calculation, and rendering layers.
(function() {
  var form = document.getElementById("calculator-form");
  var distanceInput = document.getElementById("distance");
  var originInput = document.getElementById("origin");
  var destinationInput = document.getElementById("destination");

  if (!form || !distanceInput || !originInput || !destinationInput) {
    throw new Error("Calculator form markup is incomplete.");
  }

  CONFIG.populateDatalist();
  CONFIG.setupDistanceAutofill();

  form.addEventListener("input", UI.clearError);
  form.addEventListener("change", UI.clearError);
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    UI.clearError();
    UI.clearResults();

    if (!form.reportValidity()) {
      return;
    }

    var origin = originInput.value.trim();
    var destination = destinationInput.value.trim();
    if (!document.getElementById("manual-distance").checked &&
        RoutesDB.findDistance(origin, destination) === null) {
      UI.showError("Não encontramos essa rota. Marque a opção para inserir a distância manualmente.");
      return;
    }

    var selectedTransport = form.querySelector('input[name="transport"]:checked').value;
    var distance = distanceInput.value;
    UI.setLoading(true);
    window.requestAnimationFrame(function() {
      window.requestAnimationFrame(function() {
        try {
          var result = Calculator.calculate(distance, selectedTransport);
          UI.renderResults(result, Calculator.compare(distance), {
            origin: origin,
            destination: destination
          });
        } catch (error) {
          UI.showError(error.message);
        } finally {
          UI.setLoading(false);
        }
      });
    });
  });
})();
