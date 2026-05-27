document.addEventListener('DOMContentLoaded', () => {
  const estaciones = [
    { nombre: 'Villa Ballester', coords: [-34.5547, -58.5554] },
    { nombre: 'Bancalari', coords: [-34.4992, -58.5714] },
    { nombre: 'Gral. Pacheco', coords: [-34.4601, -58.6311] },
    { nombre: 'Benavídez', coords: [-34.4111, -58.6811] },
    { nombre: 'Ing. Maschwitz', coords: [-34.3854, -58.7369] },
    { nombre: 'Escobar', coords: [-34.3491, -58.7916] },
    { nombre: 'Río Luján', coords: [-34.2797, -58.8742] },
    { nombre: 'Otamendi', coords: [-34.2291, -58.9056] },
    { nombre: 'Campana', coords: [-34.1611, -58.9587] },
    { nombre: 'Kilómetro 83', coords: [-34.1378, -59.0012] },
    { nombre: 'Zárate', coords: [-34.1039, -59.0250] }
  ];

  const map = L.map('map', {
    zoomControl: false,
    attributionControl: false
  }).setView([-34.35, -58.82], 10);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
    minZoom: 7,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);

  const recorrido = L.polyline(estaciones.map(est => est.coords), {
    color: '#0c4e8a',
    weight: 5,
    opacity: 0.95,
    lineCap: 'round'
  }).addTo(map);

  const recorridoBounds = recorrido.getBounds();

  const refreshMap = () => {
    map.invalidateSize(true);
    map.fitBounds(recorridoBounds, {
      padding: [40, 40],
      maxZoom: 12
    });
  };

  estaciones.forEach((estacion, index) => {
    const marker = L.circleMarker(estacion.coords, {
      radius: 10,
      fillColor: '#0c4e8a',
      color: '#ffffff',
      weight: 3,
      fillOpacity: 1,
      opacity: 1
    }).addTo(map);

    marker.bindPopup(`<strong>${estacion.nombre}</strong><br>Estación ${index + 1} de ${estaciones.length}`);
  });

  const centrarMapa = () => {
    map.fitBounds(recorridoBounds, {
      padding: [40, 40],
      maxZoom: 12
    });
  };

  const verRecorridoCompleto = () => {
    map.fitBounds(recorridoBounds, {
      padding: [20, 20]
    });
  };

  const forceResize = () => {
    map.invalidateSize(true);
    centrarMapa();
  };

  window.addEventListener('load', () => {
    forceResize();
    setTimeout(forceResize, 300);
  });

  setTimeout(forceResize, 600);

  const btnCenter = document.getElementById('btn-center');
  const btnFullRoute = document.getElementById('btn-full-route');

  if (btnCenter) {
    btnCenter.addEventListener('click', centrarMapa);
  }

  if (btnFullRoute) {
    btnFullRoute.addEventListener('click', verRecorridoCompleto);
  }
});
