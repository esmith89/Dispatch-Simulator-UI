import { useState, useRef, useEffect, Fragment } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/* ================================================================
   TERRE HAUTE STREET DATA
   ================================================================ */
const STREETS = [
  {
    name: 'Wabash Ave',
    dir: 'ew',
    lat: 39.4697,
    lngMin: -87.425,
    lngMax: -87.385,
  },
  { name: 'Poplar St', dir: 'ew', lat: 39.462, lngMin: -87.42, lngMax: -87.39 },
  {
    name: 'Cherry St',
    dir: 'ew',
    lat: 39.466,
    lngMin: -87.42,
    lngMax: -87.395,
  },
  { name: 'Ohio Blvd', dir: 'ew', lat: 39.48, lngMin: -87.415, lngMax: -87.39 },
  {
    name: 'Margaret Ave',
    dir: 'ew',
    lat: 39.458,
    lngMin: -87.418,
    lngMax: -87.392,
  },
  {
    name: 'Hulman St',
    dir: 'ew',
    lat: 39.455,
    lngMin: -87.42,
    lngMax: -87.385,
  },
  { name: 'Locust St', dir: 'ew', lat: 39.473, lngMin: -87.42, lngMax: -87.39 },
  {
    name: 'Maple Ave',
    dir: 'ew',
    lat: 39.451,
    lngMin: -87.415,
    lngMax: -87.395,
  },
  { name: 'Oak St', dir: 'ew', lat: 39.448, lngMin: -87.41, lngMax: -87.39 },
  { name: 'Elm St', dir: 'ew', lat: 39.475, lngMin: -87.418, lngMax: -87.395 },
  {
    name: 'Springhill Dr',
    dir: 'ew',
    lat: 39.485,
    lngMin: -87.41,
    lngMax: -87.385,
  },
  {
    name: 'Davis Ave',
    dir: 'ew',
    lat: 39.443,
    lngMin: -87.41,
    lngMax: -87.395,
  },
  {
    name: 'Ft Harrison Rd',
    dir: 'ew',
    lat: 39.49,
    lngMin: -87.405,
    lngMax: -87.38,
  },
  {
    name: 'Fruitridge Ave',
    dir: 'ew',
    lat: 39.44,
    lngMin: -87.415,
    lngMax: -87.39,
  },
  { name: 'Hart St', dir: 'ew', lat: 39.464, lngMin: -87.418, lngMax: -87.392 },
  {
    name: 'National Ave',
    dir: 'ew',
    lat: 39.456,
    lngMin: -87.415,
    lngMax: -87.388,
  },
  { name: 'Deming St', dir: 'ew', lat: 39.472, lngMin: -87.42, lngMax: -87.39 },
  {
    name: 'Crawford St',
    dir: 'ew',
    lat: 39.477,
    lngMin: -87.418,
    lngMax: -87.392,
  },
  {
    name: 'Voorhees St',
    dir: 'ew',
    lat: 39.453,
    lngMin: -87.418,
    lngMax: -87.388,
  },
  {
    name: 'Barton Ave',
    dir: 'ew',
    lat: 39.446,
    lngMin: -87.412,
    lngMax: -87.388,
  },
  {
    name: 'Garfield Ave',
    dir: 'ew',
    lat: 39.487,
    lngMin: -87.412,
    lngMax: -87.382,
  },
  {
    name: 'Washington Ave',
    dir: 'ew',
    lat: 39.492,
    lngMin: -87.41,
    lngMax: -87.378,
  },
  {
    name: 'Eighth Ave',
    dir: 'ew',
    lat: 39.438,
    lngMin: -87.415,
    lngMax: -87.392,
  },
  { name: 'Plum St', dir: 'ew', lat: 39.495, lngMin: -87.408, lngMax: -87.376 },
  { name: '1st St', dir: 'ns', lng: -87.413, latMin: 39.432, latMax: 39.498 },
  { name: '3rd St', dir: 'ns', lng: -87.41, latMin: 39.43, latMax: 39.5 },
  { name: '7th St', dir: 'ns', lng: -87.405, latMin: 39.43, latMax: 39.495 },
  { name: '9th St', dir: 'ns', lng: -87.402, latMin: 39.432, latMax: 39.492 },
  { name: '13th St', dir: 'ns', lng: -87.398, latMin: 39.435, latMax: 39.49 },
  { name: '19th St', dir: 'ns', lng: -87.392, latMin: 39.438, latMax: 39.488 },
  { name: '25th St', dir: 'ns', lng: -87.388, latMin: 39.435, latMax: 39.485 },
  {
    name: 'Lafayette Ave',
    dir: 'ns',
    lng: -87.415,
    latMin: 39.43,
    latMax: 39.495,
  },
  { name: 'Brown Ave', dir: 'ns', lng: -87.4, latMin: 39.435, latMax: 39.49 },
  {
    name: 'College Ave',
    dir: 'ns',
    lng: -87.403,
    latMin: 39.44,
    latMax: 39.485,
  },
  { name: 'Grand Ave', dir: 'ns', lng: -87.395, latMin: 39.44, latMax: 39.48 },
  {
    name: 'Center St',
    dir: 'ns',
    lng: -87.407,
    latMin: 39.435,
    latMax: 39.488,
  },
  {
    name: 'Woodsmall Dr',
    dir: 'ns',
    lng: -87.383,
    latMin: 39.44,
    latMax: 39.48,
  },
  {
    name: 'Haythorne Ave',
    dir: 'ns',
    lng: -87.378,
    latMin: 39.442,
    latMax: 39.478,
  },
  {
    name: 'Chamberlain Dr',
    dir: 'ns',
    lng: -87.42,
    latMin: 39.432,
    latMax: 39.492,
  },
  {
    name: 'Lockport Rd',
    dir: 'ns',
    lng: -87.375,
    latMin: 39.445,
    latMax: 39.475,
  },
];

const DELIVERY_AREA = {
  latMin: 39.43,
  latMax: 39.5,
  lngMin: -87.435,
  lngMax: -87.37,
};

/* ================================================================
   HELPERS
   ================================================================ */
function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function createIrregularBoundary() {
  const { latMin, latMax, lngMin, lngMax } = DELIVERY_AREA;
  const latRange = latMax - latMin;
  const lngRange = lngMax - lngMin;
  const jitterLat = latRange * 0.1;
  const jitterLng = lngRange * 0.1;
  const ptsPerEdge = 8;
  const boundary = [];
  for (let i = 0; i <= ptsPerEdge; i++) {
    const t = i / ptsPerEdge;
    const lng =
      lngMin +
      t * lngRange +
      (i > 0 && i < ptsPerEdge ? (Math.random() - 0.5) * jitterLng * 0.5 : 0);
    const lat = latMin + (Math.random() * 2 - 1) * jitterLat;
    boundary.push([lat, lng]);
  }
  for (let i = 1; i <= ptsPerEdge; i++) {
    const t = i / ptsPerEdge;
    const lat =
      latMin +
      t * latRange +
      (i < ptsPerEdge ? (Math.random() - 0.5) * jitterLat * 0.5 : 0);
    const lng = lngMax + (Math.random() * 2 - 1) * jitterLng;
    boundary.push([lat, lng]);
  }
  for (let i = 1; i <= ptsPerEdge; i++) {
    const t = i / ptsPerEdge;
    const lng =
      lngMax -
      t * lngRange +
      (i < ptsPerEdge ? (Math.random() - 0.5) * jitterLng * 0.5 : 0);
    const lat = latMax + (Math.random() * 2 - 1) * jitterLat;
    boundary.push([lat, lng]);
  }
  for (let i = 1; i < ptsPerEdge; i++) {
    const t = i / ptsPerEdge;
    const lat = latMax - t * latRange + (Math.random() - 0.5) * jitterLat * 0.5;
    const lng = lngMin + (Math.random() * 2 - 1) * jitterLng;
    boundary.push([lat, lng]);
  }
  return boundary;
}

function pointInPolygon(lat, lng, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [yi, xi] = polygon[i];
    const [yj, xj] = polygon[j];
    if (
      yi > lat !== yj > lat &&
      lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    ) {
      inside = !inside;
    }
  }
  return inside;
}

function createVoronoiSeeds(totalRoutes, boundary) {
  const { latMin, latMax, lngMin, lngMax } = DELIVERY_AREA;
  const pad = 0.012;
  let seeds = [];
  let attempts = 0;
  while (seeds.length < totalRoutes && attempts < totalRoutes * 200) {
    attempts++;
    const lat = randomBetween(latMin - pad, latMax + pad);
    const lng = randomBetween(lngMin - pad, lngMax + pad);
    if (pointInPolygon(lat, lng, boundary)) seeds.push({ lat, lng });
  }
  while (seeds.length < totalRoutes) {
    seeds.push({
      lat: randomBetween(latMin, latMax),
      lng: randomBetween(lngMin, lngMax),
    });
  }
  const gridRes = 60;
  for (let iter = 0; iter < 8; iter++) {
    const sums = seeds.map(() => ({ lat: 0, lng: 0, count: 0 }));
    for (let r = 0; r < gridRes; r++) {
      for (let c = 0; c < gridRes; c++) {
        const lat =
          latMin - pad + (r + 0.5) * ((latMax - latMin + 2 * pad) / gridRes);
        const lng =
          lngMin - pad + (c + 0.5) * ((lngMax - lngMin + 2 * pad) / gridRes);
        if (!pointInPolygon(lat, lng, boundary)) continue;
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let s = 0; s < seeds.length; s++) {
          const d = (seeds[s].lat - lat) ** 2 + (seeds[s].lng - lng) ** 2;
          if (d < bestDist) {
            bestDist = d;
            bestIdx = s;
          }
        }
        sums[bestIdx].lat += lat;
        sums[bestIdx].lng += lng;
        sums[bestIdx].count++;
      }
    }
    seeds = seeds.map((seed, i) => {
      if (sums[i].count === 0) return seed;
      const newLat = sums[i].lat / sums[i].count;
      const newLng = sums[i].lng / sums[i].count;
      return pointInPolygon(newLat, newLng, boundary)
        ? { lat: newLat, lng: newLng }
        : seed;
    });
  }
  return seeds;
}

/* Reorder a slice of seeds by nearest-neighbour so consecutive
   indices are geographically adjacent — this makes groups cluster. */
function reorderSeedsByProximity(seeds, startIdx, count) {
  if (count <= 1) return;
  const subset = seeds.slice(startIdx, startIdx + count);
  const sorted = [subset[0]];
  const remaining = subset.slice(1);
  while (remaining.length > 0) {
    const last = sorted[sorted.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d =
        (remaining[i].lat - last.lat) ** 2 + (remaining[i].lng - last.lng) ** 2;
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    sorted.push(remaining.splice(bestIdx, 1)[0]);
  }
  for (let i = 0; i < count; i++) {
    seeds[startIdx + i] = sorted[i];
  }
}

function findNearestSeed(lat, lng, seeds) {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let s = 0; s < seeds.length; s++) {
    const d = (seeds[s].lat - lat) ** 2 + (seeds[s].lng - lng) ** 2;
    if (d < bestDist) {
      bestDist = d;
      bestIdx = s;
    }
  }
  return bestIdx;
}

function generateStopsInVoronoiCell(count, seedIdx, seeds, boundary) {
  const { latMin, latMax, lngMin, lngMax } = DELIVERY_AREA;
  const pad = 0.012;
  const stops = [];
  let attempts = 0;
  while (stops.length < count && attempts < count * 120) {
    attempts++;
    const lat = randomBetween(latMin - pad, latMax + pad);
    const lng = randomBetween(lngMin - pad, lngMax + pad);
    if (
      pointInPolygon(lat, lng, boundary) &&
      findNearestSeed(lat, lng, seeds) === seedIdx
    ) {
      const streetName = findNearestStreetName(lat, lng);
      const houseNum = Math.floor(Math.random() * 3000) + 100;
      stops.push({ lat, lng, address: `${houseNum} ${streetName}` });
    }
  }
  return sortStopsGeographically(stops);
}

function findNearestStreetName(lat, lng) {
  let bestName = 'Main St';
  let bestDist = Infinity;
  for (const street of STREETS) {
    let dist;
    if (street.dir === 'ew') {
      const clampedLng = Math.max(street.lngMin, Math.min(street.lngMax, lng));
      dist = Math.abs(street.lat - lat) * 1.2 + Math.abs(clampedLng - lng);
    } else {
      const clampedLat = Math.max(street.latMin, Math.min(street.latMax, lat));
      dist = Math.abs(street.lng - lng) + Math.abs(clampedLat - lat) * 1.2;
    }
    if (dist < bestDist) {
      bestDist = dist;
      bestName = street.name;
    }
  }
  return bestName;
}

function sortStopsGeographically(stops) {
  if (stops.length <= 1) return stops;
  const sorted = [stops[0]];
  const remaining = stops.slice(1);
  while (remaining.length > 0) {
    const last = sorted[sorted.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i++) {
      const d =
        (remaining[i].lat - last.lat) ** 2 + (remaining[i].lng - last.lng) ** 2;
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    sorted.push(remaining.splice(bestIdx, 1)[0]);
  }
  return sorted;
}

function generateRouteColors(totalRoutes) {
  const goldenAngle = 137.508;
  const colors = [];
  const lightnessLevels = [45, 58, 35, 68, 50, 40, 62, 55];
  for (let i = 0; i < totalRoutes; i++) {
    const hue = Math.round((i * goldenAngle) % 360);
    const sat = 70 + (i % 3) * 10;
    const light = lightnessLevels[i % lightnessLevels.length];
    colors.push(`hsl(${hue}, ${sat}%, ${light}%)`);
  }
  return colors;
}

function splitIntoLoads(stops, maxPerLoad) {
  if (stops.length === 0) return [];
  const numLoads = Math.max(1, Math.ceil(stops.length / maxPerLoad));
  const loads = [];
  const base = Math.floor(stops.length / numLoads);
  const remainder = stops.length % numLoads;
  let idx = 0;
  for (let i = 0; i < numLoads; i++) {
    const size = base + (i < remainder ? 1 : 0);
    loads.push({ loadNum: i + 1, stops: stops.slice(idx, idx + size) });
    idx += size;
  }
  return loads;
}

function generateRouteMetrics(type) {
  if (type === 'FSP') {
    return {
      hours: parseFloat(randomBetween(8, 10).toFixed(1)),
      pickups: Math.floor(randomBetween(0, 16)),
      miles: parseFloat(randomBetween(110, 190).toFixed(1)),
    };
  }
  return {
    hours: parseFloat(randomBetween(6, 8).toFixed(1)),
    pickups: 0,
    miles: parseFloat(randomBetween(60, 100).toFixed(1)),
  };
}

function createRouteGroups(routes, targetSize) {
  if (routes.length === 0) return [];
  if (routes.length <= targetSize + 1) return [{ groupNum: 1, routes }];
  const numGroups = Math.max(1, Math.round(routes.length / targetSize));
  const groups = [];
  const base = Math.floor(routes.length / numGroups);
  const remainder = routes.length % numGroups;
  let idx = 0;
  for (let i = 0; i < numGroups; i++) {
    const size = base + (i < remainder ? 1 : 0);
    groups.push({ groupNum: i + 1, routes: routes.slice(idx, idx + size) });
    idx += size;
  }
  return groups;
}

/* ================================================================
   APP COMPONENT
   ================================================================ */
export default function App() {
  const [selectedSlic, setSelectedSlic] = useState('INTER/4780');
  const [fspRoutes, setFspRoutes] = useState(12);
  const [ssdRoutes, setSsdRoutes] = useState(6);
  const [gigRoutes, setGigRoutes] = useState(8);
  const [totalStops, setTotalStops] = useState('');
  const [strategy, setStrategy] = useState('balanced');

  const [ssdCommercial, setSsdCommercial] = useState(false);
  const [ssdTimeSensitive, setSsdTimeSensitive] = useState(false);
  const [ssdPickups, setSsdPickups] = useState(false);

  const [gigCommercial, setGigCommercial] = useState(false);
  const [gigTimeSensitive, setGigTimeSensitive] = useState(false);
  const [gigPickups, setGigPickups] = useState(false);

  const [plan, setPlan] = useState(null);
  const [settingsCollapsed, setSettingsCollapsed] = useState(false);
  const [showRouteList, setShowRouteList] = useState(false);
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [eowMode, setEowMode] = useState(false);
  const [eowPins, setEowPins] = useState([]);

  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const routeLayersRef = useRef(null);
  const eowModeRef = useRef(false);

  useEffect(() => {
    eowModeRef.current = eowMode;
  }, [eowMode]);

  /* Build group lookup: routeId → groupId */
  const ssdGroups = plan
    ? createRouteGroups(
        plan.routes.filter((r) => r.type === 'SSD'),
        5
      )
    : [];
  const gigGroups = plan
    ? createRouteGroups(
        plan.routes.filter((r) => r.type === 'Gig'),
        5
      )
    : [];
  const fspList = plan ? plan.routes.filter((r) => r.type === 'FSP') : [];

  const groupRouteIds = {};
  ssdGroups.forEach((g) => {
    const gid = `ssd-g${g.groupNum}`;
    g.routes.forEach((r) => {
      groupRouteIds[r.id] = gid;
    });
  });
  gigGroups.forEach((g) => {
    const gid = `gig-g${g.groupNum}`;
    g.routes.forEach((r) => {
      groupRouteIds[r.id] = gid;
    });
  });

  /* ---- Draw map ---- */
  useEffect(() => {
    if (!plan) return;

    if (mapRef.current && !mapInstanceRef.current) {
      const map = L.map(mapRef.current).setView([39.465, -87.403], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);
      mapInstanceRef.current = map;
      routeLayersRef.current = L.layerGroup().addTo(map);
      map.on('click', (e) => {
        if (eowModeRef.current) {
          setEowPins((prev) => [
            ...prev,
            { lat: e.latlng.lat, lng: e.latlng.lng, id: Date.now() },
          ]);
        }
      });
    }

    if (!mapInstanceRef.current || !routeLayersRef.current) return;

    const map = mapInstanceRef.current;
    const layers = routeLayersRef.current;
    layers.clearLayers();

    const allLatLngs = [];
    const hasRouteSelection = selectedRouteId !== null;
    const hasGroupSelection = selectedGroupId !== null;
    const hasAnySelection = hasRouteSelection || hasGroupSelection;

    const highlightedCoords = [];

    plan.routes.forEach((route) => {
      const stops = route.stops;
      if (!stops || stops.length === 0) return;

      const isRouteSelected = route.id === selectedRouteId;
      const isGroupSelected =
        selectedGroupId !== null && groupRouteIds[route.id] === selectedGroupId;
      const isHighlighted = isRouteSelected || isGroupSelected;
      const dimmed = hasAnySelection && !isHighlighted;

      const coords = stops.map((s) => [s.lat, s.lng]);
      allLatLngs.push(...coords);
      if (isHighlighted) highlightedCoords.push(...coords);

      if (coords.length > 1) {
        L.polyline(coords, {
          color: route.color,
          weight: isHighlighted ? 4 : 2,
          opacity: dimmed ? 0.12 : isHighlighted ? 0.9 : 0.6,
        }).addTo(layers);
      }

      const drawDot = (stop, popup) => {
        L.circleMarker([stop.lat, stop.lng], {
          radius: isHighlighted ? 8 : 6,
          fillColor: route.color,
          color: isHighlighted ? '#000' : '#fff',
          weight: 2,
          fillOpacity: dimmed ? 0.15 : 0.9,
          bubblingMouseEvents: false,
        })
          .bindPopup(popup)
          .addTo(layers);
      };

      if (route.loads) {
        route.loads.forEach((load) => {
          load.stops.forEach((stop, i) => {
            drawDot(
              stop,
              `<b>${route.id}</b><br>Load ${load.loadNum} · Stop ${i + 1}<br>${
                stop.address
              }`
            );
          });
        });
      } else {
        stops.forEach((stop, i) => {
          drawDot(
            stop,
            `<b>${route.id}</b><br>Stop ${i + 1}<br>${stop.address}`
          );
        });
      }
    });

    eowPins.forEach((pin) => {
      const eowIcon = L.divIcon({
        className: 'eow-marker',
        html: '<div class="eow-pin-body">📍 EOW</div>',
        iconSize: [60, 28],
        iconAnchor: [30, 14],
      });
      L.marker([pin.lat, pin.lng], { icon: eowIcon })
        .on('click', () => {
          setEowPins((prev) => prev.filter((p) => p.id !== pin.id));
        })
        .addTo(layers);
    });

    if (highlightedCoords.length > 0) {
      map.fitBounds(highlightedCoords, { padding: [60, 60] });
    } else if (allLatLngs.length > 0) {
      map.fitBounds(allLatLngs, { padding: [30, 30] });
    }

    setTimeout(() => map.invalidateSize(), 300);
  }, [plan, selectedRouteId, selectedGroupId, eowPins]);

  useEffect(() => {
    if (mapInstanceRef.current) {
      setTimeout(() => mapInstanceRef.current.invalidateSize(), 400);
    }
  }, [settingsCollapsed, showRouteList]);

  const generatePlan = () => {
    let fsp = fspRoutes;
    let ssd = ssdRoutes;
    let gig = gigRoutes;

    if (strategy === 'fsp-focused') {
      fsp += Math.round(fsp * 0.2);
    } else if (strategy === 'non-fsp-focused') {
      const inc = Math.round((ssd + gig) * 0.15);
      ssd += Math.round(inc / 2);
      gig += Math.round(inc / 2);
    }

    const totalRoutes = fsp + ssd + gig;
    const stops = parseFloat(totalStops) || 0;

    const fspWeight = 4;
    const totalWeight = fsp * fspWeight + ssd + gig;
    const perWeight = totalWeight > 0 ? stops / totalWeight : 0;

    const fspStopsEach = Math.max(Math.round(perWeight * fspWeight), 0);
    const ssdStopsEach = Math.max(Math.round(perWeight), 0);
    const gigStopsEach = Math.max(Math.round(perWeight), 0);

    const boundary = createIrregularBoundary();
    const seeds = createVoronoiSeeds(totalRoutes, boundary);

    /* Reorder seeds so consecutive SSD/GIG indices are geographically adjacent */
    reorderSeedsByProximity(seeds, fsp, ssd);
    reorderSeedsByProximity(seeds, fsp + ssd, gig);

    const colors = generateRouteColors(totalRoutes);
    let ci = 0;
    let si = 0;
    const routes = [];

    for (let i = 0; i < fsp; i++) {
      const routeStops = generateStopsInVoronoiCell(
        fspStopsEach,
        si,
        seeds,
        boundary
      );
      const metrics = generateRouteMetrics('FSP');
      routes.push({
        id: `FSP-${i + 1}`,
        type: 'FSP',
        color: colors[ci++],
        stops: routeStops,
        stopCount: routeStops.length,
        loads: null,
        hours: metrics.hours,
        pickups: metrics.pickups,
        miles: metrics.miles,
      });
      si++;
    }

    for (let i = 0; i < ssd; i++) {
      const routeStops = generateStopsInVoronoiCell(
        ssdStopsEach,
        si,
        seeds,
        boundary
      );
      const loads = splitIntoLoads(routeStops, 5);
      const metrics = generateRouteMetrics('SSD');
      routes.push({
        id: `SSD-${i + 1}`,
        type: 'SSD',
        color: colors[ci++],
        stops: routeStops,
        stopCount: routeStops.length,
        loads,
        hours: metrics.hours,
        pickups: metrics.pickups,
        miles: metrics.miles,
      });
      si++;
    }

    for (let i = 0; i < gig; i++) {
      const routeStops = generateStopsInVoronoiCell(
        gigStopsEach,
        si,
        seeds,
        boundary
      );
      const loads = splitIntoLoads(routeStops, 4);
      const metrics = generateRouteMetrics('Gig');
      routes.push({
        id: `GIG-${i + 1}`,
        type: 'Gig',
        color: colors[ci++],
        stops: routeStops,
        stopCount: routeStops.length,
        loads,
        hours: metrics.hours,
        pickups: metrics.pickups,
        miles: metrics.miles,
      });
      si++;
    }

    const actualTotal = routes.reduce((s, r) => s + r.stopCount, 0);
    const avgStops =
      totalRoutes > 0 ? Math.round(actualTotal / totalRoutes) : 0;

    setPlan({
      totalRoutes,
      totalStops: actualTotal,
      avgStops,
      building: selectedSlic,
      strategy,
      routes,
    });
    setSettingsCollapsed(true);
    setShowRouteList(false);
    setSelectedRouteId(null);
    setSelectedGroupId(null);
    setEowMode(false);
    setEowPins([]);
  };

  const toggleSettings = () => setSettingsCollapsed(!settingsCollapsed);

  const handleRouteClick = (routeId) => {
    setSelectedGroupId(null);
    setSelectedRouteId(selectedRouteId === routeId ? null : routeId);
  };

  const handleGroupClick = (groupId) => {
    setSelectedRouteId(null);
    setSelectedGroupId(selectedGroupId === groupId ? null : groupId);
  };

  const renderRouteRow = (route) => {
    const isRouteSelected = selectedRouteId === route.id;
    const isGroupSelected =
      selectedGroupId !== null && groupRouteIds[route.id] === selectedGroupId;
    const rowClass =
      isRouteSelected || isGroupSelected ? 'route-row-selected' : '';
    return (
      <tr
        key={route.id}
        className={rowClass}
        onClick={() => handleRouteClick(route.id)}
      >
        <td>
          <span
            className="route-color-dot"
            style={{ background: route.color }}
          ></span>
        </td>
        <td className="route-name-cell">{route.id}</td>
        <td>{route.stopCount}</td>
        <td>{route.hours}</td>
        <td>{route.pickups}</td>
        <td>{route.miles}</td>
      </tr>
    );
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Dispatch Simulator</h1>
          <p>Contingency Planning Tool</p>
        </div>
        <div className="sidebar-slic">
          <label>Building / SLIC</label>
          <select
            value={selectedSlic}
            onChange={(e) => setSelectedSlic(e.target.value)}
          >
            <option value="INTER/4780">INTER/4780</option>
            <option value="GASTA/3045">GASTA/3045</option>
            <option value="MDHUN/2110">MDHUN/2110</option>
            <option value="MDHUN/2124">MDHUN/2124</option>
            <option value="CABLT/9222">CABLT/9222</option>
          </select>
        </div>
        <nav className="sidebar-nav">
          <div className="sidebar-nav-item active">⚙️ Plan Builder</div>
          <div className="sidebar-nav-item">📁 Saved Plans</div>
        </nav>
        {plan && (
          <div className="sidebar-actions">
            <button
              className={`btn-eow ${eowMode ? 'active' : ''}`}
              onClick={() => setEowMode(!eowMode)}
            >
              📍 {eowMode ? 'Cancel EOW' : 'Drop EOW Pin'}
            </button>
            {eowPins.length > 0 && (
              <button className="btn-clear-eow" onClick={() => setEowPins([])}>
                🗑️ Clear All EOW ({eowPins.length})
              </button>
            )}
          </div>
        )}
        <div className="sidebar-footer">v0.1.0 · Dispatch Simulator</div>
      </aside>

      <main className={`main-content ${plan ? 'has-plan' : ''}`}>
        <div className="page-header">
          <p>
            Configure route settings and generate a delivery plan for the day.
          </p>
        </div>

        <div
          className={`panel settings-panel ${
            settingsCollapsed ? 'collapsed' : ''
          }`}
        >
          <div
            className="panel-title panel-title-toggle"
            onClick={plan ? toggleSettings : undefined}
          >
            Plan Settings
            {plan && (
              <span className="collapse-icon">
                {settingsCollapsed ? '▼' : '▲'}
              </span>
            )}
          </div>
          <div className="collapsible-content">
            <div className="form-group form-group-full">
              <label>Total Stops</label>
              <input
                type="text"
                value={totalStops}
                onChange={(e) => setTotalStops(e.target.value)}
              />
            </div>
            <div className="route-types-row">
              <div className="route-type-card">
                <div className="route-type-header type-fsp-header">
                  FSP Routes
                </div>
                <div className="route-type-body">
                  <input
                    type="number"
                    min="0"
                    value={fspRoutes}
                    onChange={(e) => setFspRoutes(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="route-type-card">
                <div className="route-type-header type-ssd-header">
                  SSD Routes
                </div>
                <div className="route-type-body">
                  <input
                    type="number"
                    min="0"
                    value={ssdRoutes}
                    onChange={(e) => setSsdRoutes(Number(e.target.value))}
                  />
                  <div className="options-box">
                    <label className="checkbox-option">
                      <input
                        type="checkbox"
                        checked={ssdCommercial}
                        onChange={(e) => setSsdCommercial(e.target.checked)}
                      />{' '}
                      Include Commercial
                    </label>
                    <label className="checkbox-option">
                      <input
                        type="checkbox"
                        checked={ssdTimeSensitive}
                        onChange={(e) => setSsdTimeSensitive(e.target.checked)}
                      />{' '}
                      Include Time Sensitive Stops
                    </label>
                    <label className="checkbox-option">
                      <input
                        type="checkbox"
                        checked={ssdPickups}
                        onChange={(e) => setSsdPickups(e.target.checked)}
                      />{' '}
                      Include Pickups
                    </label>
                  </div>
                </div>
              </div>
              <div className="route-type-card">
                <div className="route-type-header type-gig-header">
                  Gig Routes
                </div>
                <div className="route-type-body">
                  <input
                    type="number"
                    min="0"
                    value={gigRoutes}
                    onChange={(e) => setGigRoutes(Number(e.target.value))}
                  />
                  <div className="options-box">
                    <label className="checkbox-option">
                      <input
                        type="checkbox"
                        checked={gigCommercial}
                        onChange={(e) => setGigCommercial(e.target.checked)}
                      />{' '}
                      Include Commercial
                    </label>
                    <label className="checkbox-option">
                      <input
                        type="checkbox"
                        checked={gigTimeSensitive}
                        onChange={(e) => setGigTimeSensitive(e.target.checked)}
                      />{' '}
                      Include Time Sensitive Stops
                    </label>
                    <label className="checkbox-option">
                      <input
                        type="checkbox"
                        checked={gigPickups}
                        onChange={(e) => setGigPickups(e.target.checked)}
                      />{' '}
                      Include Pickups
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group form-group-full">
              <label>Plan Strategy</label>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value)}
              >
                <option value="balanced">Balanced</option>
                <option value="fsp-focused">FSP Focused</option>
                <option value="non-fsp-focused">Non-FSP Focused</option>
              </select>
            </div>
            <button className="btn-generate" onClick={generatePlan}>
              Generate Plan
            </button>
          </div>
        </div>

        {plan && (
          <div className="plan-output-area">
            <div className="summary-cards">
              <div
                className="summary-card highlight clickable"
                onClick={() => {
                  setShowRouteList(!showRouteList);
                  if (showRouteList) {
                    setSelectedRouteId(null);
                    setSelectedGroupId(null);
                  }
                }}
              >
                <div className="card-value">
                  {plan.totalRoutes}
                  <span className="card-toggle-icon">
                    {showRouteList ? '▲' : '▼'}
                  </span>
                </div>
                <div className="card-label">Total Routes</div>
              </div>
              <div className="summary-card">
                <div className="card-value">{plan.totalStops}</div>
                <div className="card-label">Total Stops</div>
              </div>
              <div className="summary-card">
                <div className="card-value">{plan.avgStops}</div>
                <div className="card-label">Avg Stops / Route</div>
              </div>
            </div>

            {showRouteList && (
              <div className="route-list-dropdown">
                <table className="route-detail-table">
                  <thead>
                    <tr>
                      <th></th>
                      <th>Route</th>
                      <th>Stops</th>
                      <th>Hours</th>
                      <th>Pickups</th>
                      <th>Miles</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fspList.length > 0 && (
                      <Fragment>
                        <tr className="group-header-row">
                          <td colSpan={6}>FSP Routes ({fspList.length})</td>
                        </tr>
                        {fspList.map(renderRouteRow)}
                      </Fragment>
                    )}
                    {ssdGroups.map((group) => {
                      const gid = `ssd-g${group.groupNum}`;
                      return (
                        <Fragment key={gid}>
                          <tr
                            className={`group-header-row clickable ${
                              selectedGroupId === gid ? 'group-selected' : ''
                            }`}
                            onClick={() => handleGroupClick(gid)}
                          >
                            <td colSpan={6}>
                              SSD Group {group.groupNum} ({group.routes.length}{' '}
                              routes)
                            </td>
                          </tr>
                          {group.routes.map(renderRouteRow)}
                        </Fragment>
                      );
                    })}
                    {gigGroups.map((group) => {
                      const gid = `gig-g${group.groupNum}`;
                      return (
                        <Fragment key={gid}>
                          <tr
                            className={`group-header-row clickable ${
                              selectedGroupId === gid ? 'group-selected' : ''
                            }`}
                            onClick={() => handleGroupClick(gid)}
                          >
                            <td colSpan={6}>
                              Gig Group {group.groupNum} ({group.routes.length}{' '}
                              routes)
                            </td>
                          </tr>
                          {group.routes.map(renderRouteRow)}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="map-container" ref={mapRef}></div>
            <button className="btn-export">Export to DPS</button>
          </div>
        )}

        {!plan && (
          <div className="panel">
            <div className="empty-state">
              <h3>No Plan Generated Yet</h3>
              <p>Configure your settings above and click Generate Plan.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
