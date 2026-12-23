// Route distances are approximate road distances in kilometers.
var RoutesDB = {
  // Each route connects two Brazilian cities and records the distance in km.
  routes: [
    { origin: "São Paulo, SP", destination: "Rio de Janeiro, RJ", distanceKm: 430 },
    { origin: "São Paulo, SP", destination: "Brasília, DF", distanceKm: 1015 },
    { origin: "Rio de Janeiro, RJ", destination: "Brasília, DF", distanceKm: 1148 },
    { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKm: 95 },
    { origin: "Rio de Janeiro, RJ", destination: "Niterói, RJ", distanceKm: 13 },
    { origin: "Belo Horizonte, MG", destination: "Ouro Preto, MG", distanceKm: 100 },
    { origin: "São Paulo, SP", destination: "Curitiba, PR", distanceKm: 408 },
    { origin: "São Paulo, SP", destination: "Belo Horizonte, MG", distanceKm: 586 },
    { origin: "São Paulo, SP", destination: "Vitória, ES", distanceKm: 882 },
    { origin: "São Paulo, SP", destination: "Florianópolis, SC", distanceKm: 705 },
    { origin: "São Paulo, SP", destination: "Porto Alegre, RS", distanceKm: 1120 },
    { origin: "São Paulo, SP", destination: "Goiânia, GO", distanceKm: 926 },
    { origin: "São Paulo, SP", destination: "Campo Grande, MS", distanceKm: 1014 },
    { origin: "São Paulo, SP", destination: "Cuiabá, MT", distanceKm: 1614 },
    { origin: "São Paulo, SP", destination: "Salvador, BA", distanceKm: 1962 },
    { origin: "São Paulo, SP", destination: "Recife, PE", distanceKm: 2660 },
    { origin: "São Paulo, SP", destination: "Fortaleza, CE", distanceKm: 3120 },
    { origin: "Rio de Janeiro, RJ", destination: "Vitória, ES", distanceKm: 521 },
    { origin: "Rio de Janeiro, RJ", destination: "Belo Horizonte, MG", distanceKm: 434 },
    { origin: "Rio de Janeiro, RJ", destination: "Curitiba, PR", distanceKm: 852 },
    { origin: "Rio de Janeiro, RJ", destination: "Salvador, BA", distanceKm: 1649 },
    { origin: "Brasília, DF", destination: "Goiânia, GO", distanceKm: 209 },
    { origin: "Brasília, DF", destination: "Belo Horizonte, MG", distanceKm: 716 },
    { origin: "Brasília, DF", destination: "Cuiabá, MT", distanceKm: 1133 },
    { origin: "Brasília, DF", destination: "Palmas, TO", distanceKm: 811 },
    { origin: "Brasília, DF", destination: "Salvador, BA", distanceKm: 1446 },
    { origin: "Salvador, BA", destination: "Recife, PE", distanceKm: 839 },
    { origin: "Salvador, BA", destination: "Aracaju, SE", distanceKm: 325 },
    { origin: "Salvador, BA", destination: "Fortaleza, CE", distanceKm: 1389 },
    { origin: "Recife, PE", destination: "Fortaleza, CE", distanceKm: 800 },
    { origin: "Recife, PE", destination: "Natal, RN", distanceKm: 286 },
    { origin: "Fortaleza, CE", destination: "Teresina, PI", distanceKm: 634 },
    { origin: "Fortaleza, CE", destination: "Natal, RN", distanceKm: 537 },
    { origin: "Belém, PA", destination: "São Luís, MA", distanceKm: 806 },
    { origin: "Manaus, AM", destination: "Boa Vista, RR", distanceKm: 785 },
    { origin: "Curitiba, PR", destination: "Florianópolis, SC", distanceKm: 300 },
    { origin: "Porto Alegre, RS", destination: "Florianópolis, SC", distanceKm: 376 },
    { origin: "São Paulo, SP", destination: "Santos, SP", distanceKm: 72 },
    { origin: "Campinas, SP", destination: "Ribeirão Preto, SP", distanceKm: 225 }
  ],

  // Return every city used by the routes once, in Brazilian alphabetical order.
  getAllCities: function() {
    var cities = new Set();

    this.routes.forEach(function(route) {
      cities.add(route.origin);
      cities.add(route.destination);
    });

    return Array.from(cities).sort(function(cityA, cityB) {
      return cityA.localeCompare(cityB, "pt-BR");
    });
  },

  // Match a route without regard to case, surrounding whitespace, or direction.
  findDistance: function(origin, destination) {
    var normalizedOrigin = String(origin || "").trim().toLowerCase();
    var normalizedDestination = String(destination || "").trim().toLowerCase();
    var route = this.routes.find(function(item) {
      var routeOrigin = item.origin.trim().toLowerCase();
      var routeDestination = item.destination.trim().toLowerCase();

      return (routeOrigin === normalizedOrigin && routeDestination === normalizedDestination) ||
        (routeOrigin === normalizedDestination && routeDestination === normalizedOrigin);
    });

    return route ? route.distanceKm : null;
  }
};
