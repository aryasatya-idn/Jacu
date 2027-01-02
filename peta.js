// Peta OpenStreetMap (Leaflet). Dimuat hanya saat peta dibuka.
window.JacuPeta = (() => {
  const UBIN = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', ATR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  let ready, map, layer, last, aku, lastMe;
  const load = () => ready ??= new Promise((ok, no) => {
    const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'leaflet/leaflet.css'; document.head.append(c);
    const s = document.createElement('script'); s.src = 'leaflet/leaflet.js'; s.onload = () => { const m = document.createElement('script'); m.src = 'leaflet/markercluster.js'; m.onload = ok; m.onerror = s.onerror; document.head.append(m) }; s.onerror = () => { ready = null; s.remove(); no(new Error('leaflet')) }; document.head.append(s);
  });
  // pins: [{ id, lat, lng, name, open, html }]
  const show = async (el, pins, me) => {
    if (!map) el.classList.add('muat');
    try { await load() } catch (e) { el.classList.remove('muat'); throw e }
    if (!map) {
      map = L.map(el, { zoomControl: false, scrollWheelZoom: false }).setView([-7.966, 112.63], 13);
      L.tileLayer(UBIN, { maxZoom: 19, attribution: ATR }).on('load', () => el.classList.remove('muat')).addTo(map);
      map.attributionControl.setPrefix(false); L.control.zoom({ position: 'bottomleft' }).addTo(map); layer = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 46, disableClusteringAtZoom: 17, iconCreateFunction: c => L.divIcon({ className: 'klp', html: c.getChildCount(), iconSize: [40, 40] }) }).addTo(map);
    }
    map.invalidateSize(); layer.clearLayers();
    layer.addLayers(pins.map(p => L.marker([p.lat, p.lng], { title: p.name, alt: p.name, icon: L.divIcon({ className: 'pin ' + p.cls, iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28] }) }).bindPopup(p.html)));
    const k = pins.map(p => p.id).join(); if (k !== last && pins.length) map.fitBounds(pins.map(p => [p.lat, p.lng]), { padding: [45, 45], paddingTopLeft: [45, 60], maxZoom: 15, animate: false }); last = k;
    aku?.remove(); aku = me ? L.marker(me, { icon: L.divIcon({ className: 'aku', iconSize: [22, 22] }), zIndexOffset: 9999, interactive: false, keyboard: false }).addTo(map) : null;
    if (me && lastMe !== String(me) && pins.length && map.distance(me, [pins[0].lat, pins[0].lng]) < 15000) map.setView(me, 15, { animate: false }); lastMe = String(me);
  };
  // Peta kecil di halaman kafe. Dipakai ulang supaya tidak berkedip saat halaman digambar ulang. Tidak bisa digeser agar tidak mengganggu gulir.
  let kotak, mini, titik, kini;
  const kecil = async (el, s, cls) => {
    if (kotak) el.append(kotak); else el.classList.add('muat');
    try { await load() } catch (e) { el.classList.remove('muat'); throw e }
    if (!el.isConnected) return;
    if (!mini) {
      kotak = document.createElement('div'); el.append(kotak);
      mini = L.map(kotak, { zoomControl: false, dragging: false, touchZoom: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, minZoom: 12 });
      L.control.zoom({ position: 'bottomleft' }).addTo(mini); mini.attributionControl.setPrefix(false);
      L.tileLayer(UBIN, { maxZoom: 19, attribution: ATR }).on('load', () => document.getElementById('lok')?.classList.remove('muat')).addTo(mini);
    }
    mini.invalidateSize({ animate: false });
    if (kini !== s.id) { mini.setView([s.lat, s.lng], s.geo_approx ? 15 : 16, { animate: false }); kini = s.id }
    titik?.remove(); titik = L.marker([s.lat, s.lng], { interactive: false, keyboard: false, icon: L.divIcon({ className: 'pin ' + cls, iconSize: [34, 34], iconAnchor: [17, 34] }) }).addTo(mini);
  };
  return { show, kecil };
})();
