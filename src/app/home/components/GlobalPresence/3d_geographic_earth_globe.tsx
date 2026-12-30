"use client";

import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react";
import * as THREE from "three";

export interface GlobeLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  type?: "country" | "state" | "city" | "location";
  color?: string;
  population?: string;
  description?: string;
  metadata?: Record<string, unknown>;
}

export interface GlobeConnection {
  id?: string;
  from: string;
  to: string;
  color?: string;
  arcHeight?: number;
  speed?: number;
}

export interface CountryData {
  id: string;
  name: string;
  iso2: string;
  iso3: string;
  continent: string;
  bbox?: [number, number, number, number]; // [minLng, minLat, maxLng, maxLat]
  polygons: [number, number][][][]; // MultiPolygon coordinates [lng, lat]
  centroid?: [number, number]; // [lat, lng]
}

export interface GlobeProps {
  locations?: GlobeLocation[];
  connections?: GlobeConnection[];
  selectedLocation?: GlobeLocation | null;
  focusedLocation?: GlobeLocation | null;
  onLocationSelect?: (location: GlobeLocation) => void;
  onCountrySelect?: (country: {
    id: string;
    name: string;
    iso2: string;
    iso3: string;
    continent: string;
  }) => void;
  showCountries?: boolean;
  showBorders?: boolean;
  showGrid?: boolean;
  showLocations?: boolean;
  showAtmosphere?: boolean;
  showClouds?: boolean;
  showNightLights?: boolean;
  showConnections?: boolean;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  enableZoom?: boolean;
  radius?: number;
  cloudOpacity?: number;
  sunIntensity?: number;
  className?: string;
  style?: React.CSSProperties;
  showFloatingHud?: boolean;
  showLocationCard?: boolean;
  showTooltips?: boolean;
  transparentBg?: boolean;
}

export interface GlobeRef {
  focusLocation: (location: GlobeLocation, duration?: number) => void;
  focusCoordinates: (lat: number, lng: number, duration?: number) => void;
  resetView: () => void;
}

export function latLngToVector3(
  latitude: number,
  longitude: number,
  radius: number = 100,
  altitudeOffset: number = 0,
): THREE.Vector3 {
  const phi = (90 - latitude) * (Math.PI / 180);
  const theta = (longitude + 180) * (Math.PI / 180);
  const r = radius + altitudeOffset;

  const x = -(r * Math.sin(phi) * Math.cos(theta));
  const y = r * Math.cos(phi);
  const z = r * Math.sin(phi) * Math.sin(theta);

  return new THREE.Vector3(x, y, z);
}

export function vector3ToLatLng(
  point: THREE.Vector3,
  _radius: number = 100,
): { latitude: number; longitude: number } {
  const norm = point.clone().normalize();
  const phi = Math.acos(Math.max(-1, Math.min(1, norm.y)));
  const latitude = 90 - phi * (180 / Math.PI);
  const theta = Math.atan2(norm.z, -norm.x);
  let longitude = theta * (180 / Math.PI) - 180;

  while (longitude < -180) longitude += 360;
  while (longitude > 180) longitude -= 360;

  return { latitude, longitude };
}

function createCurvedArcPoints(
  startVec: THREE.Vector3,
  endVec: THREE.Vector3,
  radius: number,
  arcElevation: number = 0.22,
  pointCount: number = 64,
): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const distance = startVec.distanceTo(endVec);
  const maxAltitude =
    (distance / (radius * 2)) * radius * arcElevation * 2.0 + radius * 0.035;

  for (let i = 0; i <= pointCount; i++) {
    const t = i / pointCount;
    const slerpPoint = new THREE.Vector3().copy(startVec).lerp(endVec, t);
    slerpPoint.normalize();
    const altitude = Math.sin(t * Math.PI) * maxAltitude;
    slerpPoint.multiplyScalar(radius + altitude);
    points.push(slerpPoint);
  }
  return points;
}

function isPointInPolygonRing(
  point: [number, number],
  ring: [number, number][],
): boolean {
  const x = point[0];
  const y = point[1];
  let inside = false;

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isPointInCountry(
  lng: number,
  lat: number,
  country: CountryData,
): boolean {
  if (country.bbox) {
    const [minLng, minLat, maxLng, maxLat] = country.bbox;
    if (lng < minLng || lng > maxLng || lat < minLat || lat > maxLat) {
      return false;
    }
  }

  for (const polygon of country.polygons) {
    if (polygon.length > 0 && isPointInPolygonRing([lng, lat], polygon[0])) {
      let inHole = false;
      for (let h = 1; h < polygon.length; h++) {
        if (isPointInPolygonRing([lng, lat], polygon[h])) {
          inHole = true;
          break;
        }
      }
      if (!inHole) return true;
    }
  }
  return false;
}

export const CORE_COUNTRIES_DATA: CountryData[] = [
  {
    id: "IND",
    name: "India",
    iso2: "IN",
    iso3: "IND",
    continent: "Asia",
    centroid: [20.5937, 78.9629],
    bbox: [68.1, 6.7, 97.4, 35.5],
    polygons: [
      [
        [
          [74.8, 37.0],
          [80.3, 31.0],
          [88.2, 27.9],
          [92.0, 27.8],
          [97.3, 28.2],
          [95.2, 24.1],
          [92.6, 21.3],
          [89.0, 21.6],
          [85.0, 19.5],
          [80.2, 13.0],
          [77.5, 8.1],
          [74.8, 13.0],
          [72.8, 19.0],
          [68.2, 23.5],
          [72.5, 27.5],
          [74.8, 37.0],
        ],
      ],
    ],
  },
  {
    id: "USA",
    name: "United States",
    iso2: "US",
    iso3: "USA",
    continent: "North America",
    centroid: [37.0902, -95.7129],
    bbox: [-125.0, 24.5, -66.9, 49.4],
    polygons: [
      [
        [
          [-124.7, 48.4],
          [-117.0, 49.0],
          [-95.0, 49.0],
          [-82.5, 45.3],
          [-70.0, 44.0],
          [-66.9, 44.8],
          [-71.0, 42.0],
          [-74.0, 40.5],
          [-76.0, 37.0],
          [-80.5, 25.0],
          [-83.0, 29.5],
          [-90.0, 29.5],
          [-97.0, 26.0],
          [-104.0, 30.0],
          [-117.0, 32.5],
          [-124.4, 40.4],
          [-124.7, 48.4],
        ],
      ],
    ],
  },
  {
    id: "GBR",
    name: "United Kingdom",
    iso2: "GB",
    iso3: "GBR",
    continent: "Europe",
    centroid: [55.3781, -3.436],
    bbox: [-8.6, 49.8, 1.8, 58.7],
    polygons: [
      [
        [
          [-5.7, 50.0],
          [-3.5, 50.3],
          [0.5, 51.0],
          [1.8, 52.5],
          [0.3, 53.8],
          [-1.2, 55.0],
          [-2.0, 57.0],
          [-3.4, 58.6],
          [-5.0, 58.5],
          [-5.8, 56.8],
          [-4.8, 55.0],
          [-3.2, 53.8],
          [-4.6, 52.8],
          [-5.3, 51.7],
          [-5.7, 50.0],
        ],
      ],
    ],
  },
  {
    id: "FRA",
    name: "France",
    iso2: "FR",
    iso3: "FRA",
    continent: "Europe",
    centroid: [46.2276, 2.2137],
    bbox: [-5.1, 41.3, 9.6, 51.1],
    polygons: [
      [
        [
          [-4.8, 48.4],
          [-2.5, 48.7],
          [-1.6, 49.7],
          [1.6, 50.9],
          [3.4, 51.4],
          [6.2, 50.5],
          [7.5, 47.6],
          [6.8, 45.9],
          [6.0, 43.5],
          [3.1, 42.4],
          [-1.8, 43.4],
          [-1.2, 46.0],
          [-3.0, 47.5],
          [-4.8, 48.4],
        ],
      ],
    ],
  },
  {
    id: "DEU",
    name: "Germany",
    iso2: "DE",
    iso3: "DEU",
    continent: "Europe",
    centroid: [51.1657, 10.4515],
    bbox: [5.8, 47.2, 15.0, 55.1],
    polygons: [
      [
        [
          [6.0, 50.5],
          [7.1, 53.2],
          [8.5, 54.9],
          [9.8, 54.8],
          [14.1, 53.8],
          [14.7, 51.0],
          [12.5, 50.2],
          [13.0, 47.7],
          [10.0, 47.5],
          [7.5, 47.6],
          [7.6, 49.0],
          [6.0, 50.5],
        ],
      ],
    ],
  },
  {
    id: "ESP",
    name: "Spain",
    iso2: "ES",
    iso3: "ESP",
    continent: "Europe",
    centroid: [40.4637, -3.7492],
    bbox: [-9.3, 36.0, 3.3, 43.8],
    polygons: [
      [
        [
          [-9.3, 42.0],
          [-8.9, 43.8],
          [-2.0, 43.4],
          [3.3, 42.4],
          [0.8, 40.7],
          [-0.5, 38.0],
          [-1.8, 36.8],
          [-5.4, 36.0],
          [-6.5, 36.8],
          [-7.5, 37.2],
          [-6.8, 41.5],
          [-9.3, 42.0],
        ],
      ],
    ],
  },
  {
    id: "ITA",
    name: "Italy",
    iso2: "IT",
    iso3: "ITA",
    continent: "Europe",
    centroid: [41.8719, 12.5674],
    bbox: [6.6, 36.6, 18.5, 47.1],
    polygons: [
      [
        [
          [7.5, 45.0],
          [10.5, 46.2],
          [13.5, 46.0],
          [13.0, 43.5],
          [16.0, 41.8],
          [18.5, 40.2],
          [16.5, 39.0],
          [16.0, 38.0],
          [15.5, 38.2],
          [14.0, 41.0],
          [10.5, 44.0],
          [7.5, 45.0],
        ],
      ],
    ],
  },
  {
    id: "EGY",
    name: "Egypt",
    iso2: "EG",
    iso3: "EGY",
    continent: "Africa",
    centroid: [26.8206, 30.8025],
    bbox: [24.7, 22.0, 36.9, 31.6],
    polygons: [
      [
        [
          [25.0, 31.6],
          [31.5, 31.4],
          [34.0, 31.2],
          [34.5, 27.8],
          [35.5, 23.0],
          [36.9, 22.0],
          [25.0, 22.0],
          [25.0, 31.6],
        ],
      ],
    ],
  },
  {
    id: "ZAF",
    name: "South Africa",
    iso2: "ZA",
    iso3: "ZAF",
    continent: "Africa",
    centroid: [-30.5595, 22.9375],
    bbox: [16.4, -34.8, 32.9, -22.1],
    polygons: [
      [
        [
          [16.4, -28.6],
          [20.0, -22.1],
          [29.9, -22.2],
          [32.0, -26.8],
          [31.0, -30.0],
          [28.0, -32.8],
          [20.0, -34.8],
          [18.0, -34.0],
          [16.4, -28.6],
        ],
      ],
    ],
  },
  {
    id: "BRA",
    name: "Brazil",
    iso2: "BR",
    iso3: "BRA",
    continent: "South America",
    centroid: [-14.235, -51.9253],
    bbox: [-73.9, -33.7, -34.7, 5.3],
    polygons: [
      [
        [
          [-60.0, 5.2],
          [-51.0, 4.0],
          [-44.0, -2.5],
          [-35.0, -5.5],
          [-35.0, -9.0],
          [-39.0, -18.0],
          [-43.0, -23.0],
          [-48.5, -26.0],
          [-53.0, -33.5],
          [-57.5, -30.0],
          [-58.0, -22.0],
          [-68.0, -10.0],
          [-73.0, -7.0],
          [-70.0, 0.0],
          [-60.0, 5.2],
        ],
      ],
    ],
  },
  {
    id: "JPN",
    name: "Japan",
    iso2: "JP",
    iso3: "JPN",
    continent: "Asia",
    centroid: [36.2048, 138.2529],
    bbox: [129.5, 31.0, 145.8, 45.5],
    polygons: [
      [
        [
          [131.0, 31.5],
          [135.0, 33.5],
          [140.0, 35.5],
          [142.0, 40.0],
          [145.5, 44.0],
          [141.0, 45.4],
          [139.0, 41.5],
          [136.0, 36.0],
          [131.0, 34.0],
          [131.0, 31.5],
        ],
      ],
    ],
  },
  {
    id: "AUS",
    name: "Australia",
    iso2: "AU",
    iso3: "AUS",
    continent: "Oceania",
    centroid: [-25.2744, 133.7751],
    bbox: [113.0, -39.2, 153.6, -10.7],
    polygons: [
      [
        [
          [131.0, -12.0],
          [136.0, -12.0],
          [142.0, -10.7],
          [148.0, -20.0],
          [153.5, -28.0],
          [150.0, -37.5],
          [140.0, -38.0],
          [136.0, -35.0],
          [128.0, -32.0],
          [115.0, -34.0],
          [113.5, -22.0],
          [122.0, -17.0],
          [131.0, -12.0],
        ],
      ],
    ],
  },
];

export const DEFAULT_LOCATIONS: GlobeLocation[] = [
  {
    id: "delhi",
    name: "New Delhi",
    latitude: 28.6139,
    longitude: 77.209,
    type: "city",
    color: "#f59e0b",
    population: "33M",
    description: "Capital of India located in the fertile northern plains.",
  },
  {
    id: "london",
    name: "London",
    latitude: 51.5072,
    longitude: -0.1276,
    type: "city",
    color: "#38bdf8",
    population: "9.5M",
    description: "Historic UK metropolis located on the River Thames.",
  },
  {
    id: "new-york",
    name: "New York",
    latitude: 40.7128,
    longitude: -74.006,
    type: "city",
    color: "#a855f7",
    population: "8.8M",
    description: "Global commercial and cultural hub on the US East Coast.",
  },
  {
    id: "tokyo",
    name: "Tokyo",
    latitude: 35.6762,
    longitude: 139.6503,
    type: "city",
    color: "#ec4899",
    population: "37M",
    description: "Vibrant capital of Japan centered on Tokyo Bay.",
  },
  {
    id: "sydney",
    name: "Sydney",
    latitude: -33.8688,
    longitude: 151.2093,
    type: "city",
    color: "#10b981",
    population: "5.3M",
    description: "Major Australian coastal city known for its natural harbour.",
  },
  {
    id: "cairo",
    name: "Cairo",
    latitude: 30.0444,
    longitude: 31.2357,
    type: "city",
    color: "#eab308",
    population: "21.5M",
    description: "Egyptian metropolis situated directly on the Nile Delta.",
  },
  {
    id: "paris",
    name: "Paris",
    latitude: 48.8566,
    longitude: 2.3522,
    type: "city",
    color: "#60a5fa",
    population: "11M",
    description:
      "Capital of France and European cultural center along the Seine.",
  },
];

export const DEFAULT_CONNECTIONS: GlobeConnection[] = [
  { from: "delhi", to: "london", color: "#38bdf8", speed: 0.8 },
  { from: "london", to: "new-york", color: "#a855f7", speed: 0.85 },
  { from: "london", to: "cairo", color: "#f59e0b", speed: 0.75 },
  { from: "tokyo", to: "sydney", color: "#10b981", speed: 0.9 },
  { from: "new-york", to: "tokyo", color: "#ec4899", speed: 0.7 },
];

function createThinAtmosphereMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      uniform vec3 atmosphereColor;
      uniform vec3 lightDirection;
      void main() {
        vec3 viewDir = normalize(-vPosition);
        float rim = 1.0 - max(0.0, dot(vNormal, viewDir));
        float intensity = pow(rim, 4.6) * 0.75;

        // Subtle solar forward-scattering enhancement
        float sunDot = max(0.0, dot(vNormal, normalize(lightDirection)));
        intensity *= (0.6 + 0.4 * sunDot);

        gl_FragColor = vec4(atmosphereColor, intensity);
      }
    `,
    uniforms: {
      atmosphereColor: { value: new THREE.Color("#4ab8ff") },
      lightDirection: { value: new THREE.Vector3(-280, 220, 360).normalize() },
    },
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });
}

function createGraticuleGeometry(
  radius: number,
  stepDeg: number = 15,
): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];

  for (let lat = -75; lat <= 75; lat += stepDeg) {
    const segmentCount = 140;
    for (let i = 0; i < segmentCount; i++) {
      const lng1 = (i / segmentCount) * 360 - 180;
      const lng2 = ((i + 1) / segmentCount) * 360 - 180;
      points.push(latLngToVector3(lat, lng1, radius));
      points.push(latLngToVector3(lat, lng2, radius));
    }
  }

  for (let lng = -180; lng < 180; lng += stepDeg) {
    const segmentCount = 100;
    for (let i = 0; i < segmentCount; i++) {
      const lat1 = (i / segmentCount) * 150 - 75;
      const lat2 = ((i + 1) / segmentCount) * 150 - 75;
      points.push(latLngToVector3(lat1, lng, radius));
      points.push(latLngToVector3(lat2, lng, radius));
    }
  }

  return new THREE.BufferGeometry().setFromPoints(points);
}

function buildCountryBoundariesGeometry(
  countries: CountryData[],
  radius: number,
): THREE.BufferGeometry {
  const linePoints: THREE.Vector3[] = [];
  const offsetRadius = radius * 1.002;

  countries.forEach((country) => {
    country.polygons.forEach((poly) => {
      poly.forEach((ring) => {
        for (let i = 0; i < ring.length - 1; i++) {
          const [lng1, lat1] = ring[i];
          const [lng2, lat2] = ring[i + 1];
          linePoints.push(latLngToVector3(lat1, lng1, offsetRadius));
          linePoints.push(latLngToVector3(lat2, lng2, offsetRadius));
        }
      });
    });
  });

  return new THREE.BufferGeometry().setFromPoints(linePoints);
}

function buildSingleCountryGeometry(
  country: CountryData,
  radius: number,
): THREE.BufferGeometry {
  const linePoints: THREE.Vector3[] = [];
  const offsetRadius = radius * 1.003;

  country.polygons.forEach((poly) => {
    poly.forEach((ring) => {
      for (let i = 0; i < ring.length - 1; i++) {
        const [lng1, lat1] = ring[i];
        const [lng2, lat2] = ring[i + 1];
        linePoints.push(latLngToVector3(lat1, lng1, offsetRadius));
        linePoints.push(latLngToVector3(lat2, lng2, offsetRadius));
      }
    });
  });

  return new THREE.BufferGeometry().setFromPoints(linePoints);
}

function createFallbackEarthTextures(renderer: THREE.WebGLRenderer): {
  diffuse: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  specular: THREE.CanvasTexture;
  clouds: THREE.CanvasTexture;
} {
  const width = 2048;
  const height = 1024;

  const dCanvas = document.createElement("canvas");
  dCanvas.width = width;
  dCanvas.height = height;
  const dCtx = dCanvas.getContext("2d")!;

  const bCanvas = document.createElement("canvas");
  bCanvas.width = width;
  bCanvas.height = height;
  const bCtx = bCanvas.getContext("2d")!;

  const sCanvas = document.createElement("canvas");
  sCanvas.width = width;
  sCanvas.height = height;
  const sCtx = sCanvas.getContext("2d")!;

  const cCanvas = document.createElement("canvas");
  cCanvas.width = width;
  cCanvas.height = height;
  const cCtx = cCanvas.getContext("2d")!;

  // Deep oceanic blue
  const oceanGrad = dCtx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#081836");
  oceanGrad.addColorStop(0.3, "#0b2659");
  oceanGrad.addColorStop(0.5, "#0f3272");
  oceanGrad.addColorStop(0.7, "#0b2659");
  oceanGrad.addColorStop(1, "#081836");
  dCtx.fillStyle = oceanGrad;
  dCtx.fillRect(0, 0, width, height);

  // Bump baseline
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, width, height);

  // Specular: Oceans are white (highly reflective), land will be painted black (matte)
  sCtx.fillStyle = "#ffffff";
  sCtx.fillRect(0, 0, width, height);

  cCtx.clearRect(0, 0, width, height);

  // Approximate continents onto fallback texture
  const toXY = (lng: number, lat: number): [number, number] => [
    ((lng + 180) / 360) * width,
    ((90 - lat) / 180) * height,
  ];

  CORE_COUNTRIES_DATA.forEach((country) => {
    country.polygons.forEach((poly) => {
      poly.forEach((ring) => {
        dCtx.beginPath();
        bCtx.beginPath();
        sCtx.beginPath();

        for (let i = 0; i < ring.length; i++) {
          const [x, y] = toXY(ring[i][0], ring[i][1]);
          if (i === 0) {
            dCtx.moveTo(x, y);
            bCtx.moveTo(x, y);
            sCtx.moveTo(x, y);
          } else {
            dCtx.lineTo(x, y);
            bCtx.lineTo(x, y);
            sCtx.lineTo(x, y);
          }
        }

        dCtx.closePath();
        bCtx.closePath();
        sCtx.closePath();

        if (country.id === "EGY" || country.continent === "Africa") {
          dCtx.fillStyle = "#c9a674";
        } else {
          dCtx.fillStyle = "#2d5a27";
        }
        dCtx.fill();

        // Land is diffuse/matte in specular map
        sCtx.fillStyle = "#111111";
        sCtx.fill();

        // Mountains relief
        bCtx.fillStyle = "#a8a8a8";
        bCtx.fill();
      });
    });
  });

  // Soft atmospheric cloud belt fallback
  for (let x = 0; x < width; x += 60) {
    const cy = height * 0.48 + Math.sin(x * 0.02) * 35;
    const grad = cCtx.createRadialGradient(x, cy, 2, x, cy, 65);
    grad.addColorStop(0, "rgba(255,255,255,0.45)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    cCtx.fillStyle = grad;
    cCtx.beginPath();
    cCtx.arc(x, cy, 65, 0, Math.PI * 2);
    cCtx.fill();
  }

  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const diffuse = new THREE.CanvasTexture(dCanvas);
  diffuse.colorSpace = THREE.SRGBColorSpace;
  diffuse.anisotropy = maxAniso;

  const bump = new THREE.CanvasTexture(bCanvas);
  bump.anisotropy = maxAniso;

  const specular = new THREE.CanvasTexture(sCanvas);
  specular.anisotropy = maxAniso;

  const clouds = new THREE.CanvasTexture(cCanvas);
  clouds.anisotropy = maxAniso;

  return { diffuse, bump, specular, clouds };
}

function loadSatelliteEarthTextures(
  renderer: THREE.WebGLRenderer,
  onLoaded: (textures: {
    albedo: THREE.Texture;
    bump: THREE.Texture;
    specular: THREE.Texture;
    clouds: THREE.Texture;
    night?: THREE.Texture;
  }) => void,
) {
  const textureLoader = new THREE.TextureLoader();
  textureLoader.setCrossOrigin("anonymous");

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  // Primary mirrors for NASA Blue Marble equirectangular assets
  const urls = {
    albedo:
      "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg",
    bump: "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png",
    specular:
      "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-water.png",
    clouds:
      "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-clouds.png",
    night:
      "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg",
  };

  const backupUrls = {
    albedo: "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
    bump: "https://unpkg.com/three-globe/example/img/earth-topology.png",
    specular: "https://unpkg.com/three-globe/example/img/earth-water.png",
    clouds: "https://unpkg.com/three-globe/example/img/earth-clouds.png",
    night: "https://unpkg.com/three-globe/example/img/earth-night.jpg",
  };

  const loadWithBackup = (
    primaryUrl: string,
    fallbackUrl: string,
    isColor: boolean,
  ): Promise<THREE.Texture> => {
    return new Promise((resolve) => {
      textureLoader.load(
        primaryUrl,
        (tex) => {
          if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.anisotropy = maxAnisotropy;
          resolve(tex);
        },
        undefined,
        () => {
          textureLoader.load(
            fallbackUrl,
            (tex) => {
              if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
              tex.generateMipmaps = true;
              tex.minFilter = THREE.LinearMipmapLinearFilter;
              tex.magFilter = THREE.LinearFilter;
              tex.anisotropy = maxAnisotropy;
              resolve(tex);
            },
            undefined,
            () => {
              // Graceful fallback
              resolve(new THREE.Texture());
            },
          );
        },
      );
    });
  };

  Promise.all([
    loadWithBackup(urls.albedo, backupUrls.albedo, true),
    loadWithBackup(urls.bump, backupUrls.bump, false),
    loadWithBackup(urls.specular, backupUrls.specular, false),
    loadWithBackup(urls.clouds, backupUrls.clouds, true),
    loadWithBackup(urls.night, backupUrls.night, true),
  ]).then(([albedo, bump, specular, clouds, night]) => {
    if (albedo.image) {
      onLoaded({ albedo, bump, specular, clouds, night });
    }
  });
}

const styles = `
  .globe-container {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 580px;
    background: #000000;
    overflow: hidden;
    user-select: none;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #f1f5f9;
    border-radius: 16px;
  }

  .globe-container.transparent-bg {
    background: transparent !important;
    min-height: unset !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    overflow: visible !important;
  }

  .globe-canvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 100% !important;
    height: 100% !important;
    display: block;
    cursor: grab;
  }

  .globe-canvas:active {
    cursor: grabbing;
  }

  .globe-tooltip {
    position: absolute;
    pointer-events: none;
    z-index: 50;
    transform: translate(-50%, -100%);
    margin-top: -14px;
    padding: 8px 14px;
    background: rgba(8, 14, 26, 0.94);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(56, 189, 248, 0.4);
    border-radius: 10px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.9), 0 0 20px rgba(56, 189, 248, 0.25);
    white-space: nowrap;
    transition: opacity 0.12s ease;
  }

  .globe-tooltip-title {
    font-weight: 600;
    font-size: 13px;
    color: #ffffff;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .globe-tooltip-coords {
    font-size: 11px;
    font-family: monospace;
    color: #38bdf8;
    margin-top: 2px;
  }

  .globe-floating-hud {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(10, 16, 30, 0.85);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 6px 12px;
    border-radius: 30px;
    z-index: 30;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
  }

  .globe-btn-hud {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    color: #e2e8f0;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
  }

  .globe-btn-hud:hover {
    background: #0284c7;
    border-color: #38bdf8;
    color: #ffffff;
  }

  .globe-location-card {
    position: absolute;
    top: 20px;
    left: 20px;
    max-width: 320px;
    background: rgba(8, 14, 26, 0.94);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(56, 189, 248, 0.35);
    border-radius: 12px;
    padding: 14px 16px;
    z-index: 40;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.8);
  }

  .globe-badge {
    display: inline-block;
    padding: 2px 6px;
    border-radius: 4px;
    background: rgba(56, 189, 248, 0.15);
    color: #38bdf8;
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    margin-bottom: 6px;
  }
`;

export const Globe = forwardRef<GlobeRef, GlobeProps>(function Globe(
  {
    locations = DEFAULT_LOCATIONS,
    connections = DEFAULT_CONNECTIONS,
    selectedLocation = null,
    focusedLocation = null,
    onLocationSelect,
    onCountrySelect,
    showCountries: _showCountries = true,
    showBorders = false,
    showGrid = false,
    showLocations = true,
    showAtmosphere = true,
    showClouds = true,
    showNightLights = true,
    showConnections = true,
    autoRotate = true,
    autoRotateSpeed = 0.25,
    enableZoom = true,
    radius = 100,
    cloudOpacity = 0.35,
    sunIntensity = 2.8,
    className = "",
    style = {},
    showFloatingHud = true,
    showLocationCard = true,
    showTooltips = true,
    transparentBg = false,
  },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [countriesList, setCountriesList] =
    useState<CountryData[]>(CORE_COUNTRIES_DATA);
  const [hoveredLocation, setHoveredLocation] = useState<GlobeLocation | null>(
    null,
  );
  const [hoveredCountry, setHoveredCountry] = useState<CountryData | null>(
    null,
  );
  const [hoverCoords, setHoverCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [internalSelectedLoc, setInternalSelectedLoc] =
    useState<GlobeLocation | null>(null);
  const activeSelectedLoc = selectedLocation ?? internalSelectedLoc;

  // Load complete Natural Earth 110m GeoJSON boundary data asynchronously
  useEffect(() => {
    let isMounted = true;
    const geoJsonUrl =
      "https://cdn.jsdelivr.net/npm/three-globe/example/country-polygons/ne_110m_admin_0_countries.geojson";

    fetch(geoJsonUrl)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.statusText)))
      .then((geojson) => {
        if (!isMounted || !geojson?.features) return;
        const parsed: CountryData[] = geojson.features.map(
          (feat: {
            properties?: Record<string, string>;
            geometry?: { type: string; coordinates: unknown };
          }) => {
            const props = feat.properties || {};
            const geom = feat.geometry || { type: "", coordinates: [] };
            const geomType = geom.type;

            let polygons: [number, number][][][] = [];
            if (geomType === "Polygon") {
              polygons = [geom.coordinates as [number, number][][]];
            } else if (geomType === "MultiPolygon") {
              polygons = geom.coordinates as [number, number][][][];
            }

            // Calculate bounding box for fast spatial queries
            let minLng = Infinity,
              minLat = Infinity,
              maxLng = -Infinity,
              maxLat = -Infinity;
            polygons.forEach((poly) => {
              poly.forEach((ring) => {
                ring.forEach(([lng, lat]) => {
                  if (lng < minLng) minLng = lng;
                  if (lng > maxLng) maxLng = lng;
                  if (lat < minLat) minLat = lat;
                  if (lat > maxLat) maxLat = lat;
                });
              });
            });

            return {
              id:
                props.ISO_A3 ||
                props.ADM0_A3 ||
                props.NAME ||
                `country-${Math.random()}`,
              name: props.NAME || props.ADMIN || "Unknown Country",
              iso2: props.ISO_A2 || "",
              iso3: props.ISO_A3 || "",
              continent: props.CONTINENT || "World",
              bbox: [minLng, minLat, maxLng, maxLat],
              polygons,
              centroid: [(minLat + maxLat) / 2, (minLng + maxLng) / 2],
            };
          },
        );

        if (parsed.length > 0) {
          setCountriesList(parsed);
        }
      })
      .catch(() => {
        // Fallback already pre-seeded with CORE_COUNTRIES_DATA
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const threeRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    globeGroup: THREE.Group;
    earthMesh: THREE.Mesh;
    earthMat: THREE.MeshPhongMaterial;
    cloudsMesh: THREE.Mesh | null;
    cloudsMat: THREE.MeshStandardMaterial | null;
    sunLight: THREE.DirectionalLight | null;
    atmosphereMesh: THREE.Mesh | null;
    bordersMesh: THREE.LineSegments | null;
    highlightBorderMesh: THREE.LineSegments | null;
    gridMesh: THREE.LineSegments | null;
    markersGroup: THREE.Group;
    connectionsGroup: THREE.Group;
    raycaster: THREE.Raycaster;
    mouse: THREE.Vector2;
    isDragging: boolean;
    prevMousePos: { x: number; y: number };
    rotVelocity: { x: number; y: number };
    zoomDistance: number;
    targetZoomDistance: number;
    lastInteractionTime: number;
    animFrameId: number | null;
    isAnimatingFocus: boolean;
    focusTargetQuat: THREE.Quaternion | null;
    focusStartQuat: THREE.Quaternion | null;
    focusProgress: number;
    focusDuration: number;
    particles: {
      mesh: THREE.Mesh;
      points: THREE.Vector3[];
      progress: number;
      speed: number;
    }[];
  } | null>(null);

  const focusOnCoordinates = useCallback(
    (latitude: number, longitude: number, duration: number = 1100) => {
      if (!threeRefs.current) return;
      const { globeGroup } = threeRefs.current;

      const phi = (90 - latitude) * (Math.PI / 180);
      const theta = (longitude + 180) * (Math.PI / 180);

      const targetY = -theta + Math.PI / 2;
      const targetX = phi - Math.PI / 2;

      const targetEuler = new THREE.Euler(targetX, targetY, 0, "YXZ");
      const targetQuat = new THREE.Quaternion().setFromEuler(targetEuler);

      threeRefs.current.focusStartQuat = globeGroup.quaternion.clone();
      threeRefs.current.focusTargetQuat = targetQuat;
      threeRefs.current.focusProgress = 0;
      threeRefs.current.focusDuration = duration;
      threeRefs.current.isAnimatingFocus = true;
      threeRefs.current.lastInteractionTime = performance.now();
    },
    [],
  );

  useImperativeHandle(
    ref,
    () => ({
      focusLocation: (location: GlobeLocation, duration?: number) => {
        focusOnCoordinates(location.latitude, location.longitude, duration);
      },
      focusCoordinates: (lat: number, lng: number, duration?: number) => {
        focusOnCoordinates(lat, lng, duration);
      },
      resetView: () => {
        focusOnCoordinates(20, 0, 1000);
      },
    }),
    [focusOnCoordinates],
  );

  useEffect(() => {
    if (focusedLocation) {
      focusOnCoordinates(focusedLocation.latitude, focusedLocation.longitude);
    }
  }, [focusedLocation, focusOnCoordinates]);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    if (!transparentBg) {
      scene.background = new THREE.Color(0x000000);
    }

    const camera = new THREE.PerspectiveCamera(34, width / height, 1, 4000);
    const aspect = width / height;
    const targetCoverage = 0.75; 
    const vFovRad = (34 * Math.PI) / 180;
    const reqHeight = (radius * 2) / targetCoverage;
    const reqHeightForWidth = reqHeight / Math.min(1, aspect);
    const initialDistance = reqHeightForWidth / 2 / Math.tan(vFovRad / 2);
    camera.position.set(0, 0, initialDistance);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
      alpha: transparentBg,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.5));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // Directional Solar Lighting producing authentic Atlantic sun glint
    const sunLight = new THREE.DirectionalLight(0xffffff, sunIntensity);
    sunLight.position.set(-280, 220, 360);
    scene.add(sunLight);

    // Ambient illumination tailored for transparent or dark background
    const ambientLight = new THREE.AmbientLight(
      transparentBg ? 0xffffff : 0x162238,
      transparentBg ? 0.75 : 0.4,
    );
    scene.add(ambientLight);

    const rimLight = new THREE.DirectionalLight(
      transparentBg ? 0xd0e8ff : 0x224488,
      transparentBg ? 0.45 : 0.35,
    );
    rimLight.position.set(300, -150, -250);
    scene.add(rimLight);

    const globeGroup = new THREE.Group();
    // Initialize orientation directly to focused/selected location (or India HQ)
    const initialTargetLoc = focusedLocation ?? selectedLocation;
    const initLat = initialTargetLoc ? initialTargetLoc.latitude : 30.7046;
    const initLng = initialTargetLoc ? initialTargetLoc.longitude : 76.7179;
    const initPhi = (90 - initLat) * (Math.PI / 180);
    const initTheta = (initLng + 180) * (Math.PI / 180);
    const initY = -initTheta + Math.PI / 2;
    const initX = initPhi - Math.PI / 2;
    const initEuler = new THREE.Euler(initX, initY, 0, "YXZ");
    globeGroup.quaternion.setFromEuler(initEuler);
    scene.add(globeGroup);

    // Procedural initial fallback textures (seamless transition once NASA textures load)
    const fallbackTex = createFallbackEarthTextures(renderer);

    const earthGeometry = new THREE.SphereGeometry(radius, 128, 128);
    const earthMat = new THREE.MeshPhongMaterial({
      map: fallbackTex.diffuse,
      bumpMap: fallbackTex.bump,
      bumpScale: 0.04,
      specularMap: fallbackTex.specular,
      specular: new THREE.Color(0x446688),
      shininess: 24,
    });
    const earthMesh = new THREE.Mesh(earthGeometry, earthMat);
    globeGroup.add(earthMesh);

    // Dynamic Cloud Shell (R * 1.012)
    const cloudsGeom = new THREE.SphereGeometry(radius * 1.012, 128, 128);
    const cloudsMat = new THREE.MeshStandardMaterial({
      map: fallbackTex.clouds,
      transparent: true,
      opacity: cloudOpacity,
      blending: THREE.NormalBlending,
      roughness: 1.0,
      metalness: 0.0,
      depthWrite: false,
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeom, cloudsMat);
    cloudsMesh.visible = showClouds;
    globeGroup.add(cloudsMesh);

    // High-Resolution NASA Satellite Texture Pipeline
    loadSatelliteEarthTextures(
      renderer,
      ({ albedo, bump, specular, clouds, night }) => {
        earthMat.map = albedo;
        earthMat.bumpMap = bump;
        earthMat.bumpScale = 0.048;
        earthMat.specularMap = specular;
        earthMat.specular = new THREE.Color(0x6688aa);
        earthMat.shininess = 28;

        if (night && night.image && showNightLights) {
          earthMat.emissiveMap = night;
          earthMat.emissive = new THREE.Color(0xfff0d0);
          earthMat.emissiveIntensity = 0.35;
        }
        earthMat.needsUpdate = true;

        if (clouds && clouds.image) {
          cloudsMat.map = clouds;
          cloudsMat.needsUpdate = true;
        }
      },
    );

    // Rayleigh Scattering Atmospheric Glow
    const atmosphereGeom = new THREE.SphereGeometry(radius * 1.08, 64, 64);
    const atmosphereMat = createThinAtmosphereMaterial();
    const atmosphereMesh = new THREE.Mesh(atmosphereGeom, atmosphereMat);
    atmosphereMesh.visible = showAtmosphere;
    scene.add(atmosphereMesh);

    // Country Borders LineSegments
    const bordersGeom = buildCountryBoundariesGeometry(countriesList, radius);
    const bordersMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#38bdf8"),
      transparent: true,
      opacity: 0.4,
    });
    const bordersMesh = new THREE.LineSegments(bordersGeom, bordersMat);
    bordersMesh.visible = showBorders;
    globeGroup.add(bordersMesh);

    // Hover Highlight Border Mesh
    const highlightBorderMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#38bdf8"),
      transparent: true,
      opacity: 0.95,
      linewidth: 2,
    });
    const highlightBorderMesh = new THREE.LineSegments(
      new THREE.BufferGeometry(),
      highlightBorderMat,
    );
    globeGroup.add(highlightBorderMesh);

    // 15-Degree Coordinate Graticule Grid
    const gridGeom = createGraticuleGeometry(radius * 1.0015, 15);
    const gridMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#0284c7"),
      transparent: true,
      opacity: 0.2,
    });
    const gridMesh = new THREE.LineSegments(gridGeom, gridMat);
    gridMesh.visible = showGrid;
    globeGroup.add(gridMesh);

    const markersGroup = new THREE.Group();
    markersGroup.visible = showLocations;
    globeGroup.add(markersGroup);

    const connectionsGroup = new THREE.Group();
    connectionsGroup.visible = showConnections;
    globeGroup.add(connectionsGroup);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-1000, -1000);

    threeRefs.current = {
      scene,
      camera,
      renderer,
      globeGroup,
      earthMesh,
      earthMat,
      cloudsMesh,
      cloudsMat,
      sunLight,
      atmosphereMesh,
      bordersMesh,
      highlightBorderMesh,
      gridMesh,
      markersGroup,
      connectionsGroup,
      raycaster,
      mouse,
      isDragging: false,
      prevMousePos: { x: 0, y: 0 },
      rotVelocity: { x: 0, y: 0 },
      zoomDistance: initialDistance,
      targetZoomDistance: initialDistance,
      lastInteractionTime: performance.now(),
      animFrameId: null,
      isAnimatingFocus: false,
      focusTargetQuat: null,
      focusStartQuat: null,
      focusProgress: 0,
      focusDuration: 1100,
      particles: [],
    };
    if (typeof window !== "undefined") {
      (window as any).__threeState = threeRefs.current;
    }

    let resizeRafId: number | null = null;
    let lastW = 0;
    let lastH = 0;

    const onResize = (w: number, h: number) => {
      if (!threeRefs.current || w <= 0 || h <= 0) return;
      if (Math.abs(w - lastW) < 1 && Math.abs(h - lastH) < 1) return;
      lastW = w;
      lastH = h;

      const newAspect = w / h;
      threeRefs.current.camera.aspect = newAspect;
      threeRefs.current.camera.updateProjectionMatrix();
      threeRefs.current.renderer.setSize(w, h, false);

      if (!enableZoom) {
        const targetCoverage = 0.75;
        const reqH = (radius * 2) / targetCoverage;
        const reqHForW = reqH / Math.min(1, newAspect);
        const dist = reqHForW / 2 / Math.tan(vFovRad / 2);
        threeRefs.current.zoomDistance = dist;
        threeRefs.current.targetZoomDistance = dist;
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries?.length) return;
      const entry = entries[0];
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);

      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => onResize(w, h));
    });
    resizeObserver.observe(container);

    let lastTimestamp = performance.now();

    const animate = (time: number) => {
      if (!threeRefs.current) return;
      const dt = Math.min((time - lastTimestamp) / 1000, 0.1);
      lastTimestamp = time;

      const state = threeRefs.current;

      // Smooth Slerp Focus Transitions
      if (
        state.isAnimatingFocus &&
        state.focusStartQuat &&
        state.focusTargetQuat
      ) {
        state.focusProgress += (dt * 1000) / state.focusDuration;
        const t = Math.min(1, state.focusProgress);
        const easeT = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        state.globeGroup.quaternion.slerpQuaternions(
          state.focusStartQuat,
          state.focusTargetQuat,
          easeT,
        );

        if (t >= 1) state.isAnimatingFocus = false;
      } else {
        // Inertial Drag Momentum and Damping
        if (!state.isDragging) {
          if (
            Math.abs(state.rotVelocity.x) > 0.00005 ||
            Math.abs(state.rotVelocity.y) > 0.00005
          ) {
            const qY = new THREE.Quaternion().setFromAxisAngle(
              new THREE.Vector3(0, 1, 0),
              state.rotVelocity.x,
            );
            const qX = new THREE.Quaternion().setFromAxisAngle(
              new THREE.Vector3(1, 0, 0),
              state.rotVelocity.y,
            );
            state.globeGroup.quaternion.premultiply(qX).multiply(qY);
            state.rotVelocity.x *= 0.92;
            state.rotVelocity.y *= 0.92;
          } else {
            // Auto-rotation after inactivity using pure quaternion to prevent Euler gimbal reset
            const inactive = performance.now() - state.lastInteractionTime;
            if (autoRotate && inactive > 2000) {
              const qAuto = new THREE.Quaternion().setFromAxisAngle(
                new THREE.Vector3(0, 1, 0),
                autoRotateSpeed * dt * 0.35,
              );
              state.globeGroup.quaternion.multiply(qAuto);
            }
          }
        }
      }

      // Independent Realistic Cloud Atmospheric Circulation
      if (state.cloudsMesh && state.cloudsMesh.visible) {
        state.cloudsMesh.rotation.y += 0.0003;
      }

      // Smooth Zoom Damping
      state.zoomDistance +=
        (state.targetZoomDistance - state.zoomDistance) * 0.12;
      state.camera.position.z = state.zoomDistance;

      // Animate Connection Particle Photons
      state.particles.forEach((p) => {
        p.progress = (p.progress + dt * p.speed * 0.28) % 1;
        const idx = Math.floor(p.progress * (p.points.length - 1));
        const pt = p.points[idx];
        if (pt) p.mesh.position.copy(pt);
      });

      state.renderer.render(state.scene, state.camera);
      state.animFrameId = requestAnimationFrame(animate);
    };

    threeRefs.current.animFrameId = requestAnimationFrame(animate);

    return () => {
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      resizeObserver.disconnect();
      if (threeRefs.current?.animFrameId) {
        cancelAnimationFrame(threeRefs.current.animFrameId);
      }
      renderer.dispose();
      earthGeometry.dispose();
      earthMat.dispose();
      cloudsGeom.dispose();
      cloudsMat.dispose();
      atmosphereGeom.dispose();
      atmosphereMat.dispose();
      bordersGeom.dispose();
      bordersMat.dispose();
      gridGeom.dispose();
      gridMat.dispose();
      fallbackTex.diffuse.dispose();
      fallbackTex.bump.dispose();
      fallbackTex.specular.dispose();
      fallbackTex.clouds.dispose();
    };
  }, [radius, autoRotate, autoRotateSpeed, sunIntensity]);

  useEffect(() => {
    if (!threeRefs.current) return;
    const { bordersMesh } = threeRefs.current;
    if (!bordersMesh) return;

    bordersMesh.geometry.dispose();
    bordersMesh.geometry = buildCountryBoundariesGeometry(
      countriesList,
      radius,
    );
  }, [countriesList, radius]);

  useEffect(() => {
    if (!threeRefs.current) return;
    const { highlightBorderMesh } = threeRefs.current;
    if (!highlightBorderMesh) return;

    if (hoveredCountry) {
      highlightBorderMesh.geometry.dispose();
      highlightBorderMesh.geometry = buildSingleCountryGeometry(
        hoveredCountry,
        radius,
      );
      highlightBorderMesh.visible = true;
    } else {
      highlightBorderMesh.visible = false;
    }
  }, [hoveredCountry, radius]);

  useEffect(() => {
    if (!threeRefs.current) return;
    const s = threeRefs.current;
    if (s.bordersMesh) s.bordersMesh.visible = showBorders;
    if (s.gridMesh) s.gridMesh.visible = showGrid;
    if (s.atmosphereMesh) s.atmosphereMesh.visible = showAtmosphere;
    if (s.cloudsMesh) s.cloudsMesh.visible = showClouds;
    if (s.cloudsMat) s.cloudsMat.opacity = cloudOpacity;
    if (s.sunLight) s.sunLight.intensity = sunIntensity;
    if (s.markersGroup) s.markersGroup.visible = showLocations;
    if (s.connectionsGroup) s.connectionsGroup.visible = showConnections;
  }, [
    showBorders,
    showGrid,
    showAtmosphere,
    showClouds,
    cloudOpacity,
    sunIntensity,
    showLocations,
    showConnections,
  ]);

  useEffect(() => {
    if (!threeRefs.current) return;
    const { markersGroup } = threeRefs.current;

    while (markersGroup.children.length > 0) {
      const child = markersGroup.children[0];
      markersGroup.remove(child);
      child.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry)
          (obj as THREE.Mesh).geometry.dispose();
      });
    }

    locations.forEach((loc) => {
      const isSelected = activeSelectedLoc?.id === loc.id;
      const markerColor = loc.color || "#f7941d";

      if (isSelected) {
        // 3D Red Location Pin matching Global.svg
        const pinGroup = new THREE.Group();
        const surfacePos = latLngToVector3(
          loc.latitude,
          loc.longitude,
          radius * 1.002,
        );
        pinGroup.position.copy(surfacePos);

        const normal = surfacePos.clone().normalize();
        pinGroup.quaternion.setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          normal,
        );

        const pinHeight = radius * 0.088;
        const pinHeadRadius = radius * 0.046;
        const pinColor = 0xff3333;

        const pinMat = new THREE.MeshStandardMaterial({
          color: pinColor,
          roughness: 0.28,
          metalness: 0.15,
        });

        // 1. Inverted cone stem (tapering down to the globe surface at y = 0)
        const coneGeom = new THREE.ConeGeometry(radius * 0.034, pinHeight, 24);
        coneGeom.rotateZ(Math.PI);
        coneGeom.translate(0, pinHeight / 2, 0);
        const coneMesh = new THREE.Mesh(coneGeom, pinMat);
        coneMesh.userData = { locationData: loc, type: "marker" };
        pinGroup.add(coneMesh);

        // 2. Head sphere
        const headGeom = new THREE.SphereGeometry(pinHeadRadius, 24, 24);
        const headMesh = new THREE.Mesh(headGeom, pinMat);
        headMesh.position.set(0, pinHeight, 0);
        headMesh.userData = { locationData: loc, type: "marker" };
        pinGroup.add(headMesh);

        // 3. Inner white dot
        const dotGeom = new THREE.SphereGeometry(radius * 0.02, 16, 16);
        const dotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const innerDot = new THREE.Mesh(dotGeom, dotMat);
        innerDot.position.set(0, pinHeight, 0);
        innerDot.userData = { locationData: loc, type: "marker" };
        pinGroup.add(innerDot);

        // 4. Ground pulse contact ring on the surface
        const ringGeom = new THREE.RingGeometry(
          radius * 0.015,
          radius * 0.048,
          32,
        );
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xff3333,
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
        });
        const ringMesh = new THREE.Mesh(ringGeom, ringMat);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.set(0, 0.2, 0);
        pinGroup.add(ringMesh);

        pinGroup.userData = { locationData: loc, type: "marker" };
        markersGroup.add(pinGroup);
      } else {
        // Glowing orange marker for other Zenmonk global offices
        const surfacePos = latLngToVector3(
          loc.latitude,
          loc.longitude,
          radius * 1.012,
        );
        const dotGeom = new THREE.SphereGeometry(radius * 0.014, 16, 16);
        const dotMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(markerColor),
        });
        const dotMesh = new THREE.Mesh(dotGeom, dotMat);
        dotMesh.position.copy(surfacePos);
        dotMesh.userData = { locationData: loc, type: "marker" };
        markersGroup.add(dotMesh);

        const haloGeom = new THREE.RingGeometry(
          radius * 0.018,
          radius * 0.034,
          32,
        );
        const haloMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(markerColor),
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
        });
        const haloMesh = new THREE.Mesh(haloGeom, haloMat);
        haloMesh.position.copy(surfacePos);
        haloMesh.lookAt(new THREE.Vector3(0, 0, 0));
        haloMesh.userData = { locationData: loc, type: "marker" };
        markersGroup.add(haloMesh);
      }
    });
  }, [locations, activeSelectedLoc, radius]);

  useEffect(() => {
    if (!threeRefs.current) return;
    const { connectionsGroup, particles } = threeRefs.current;

    while (connectionsGroup.children.length > 0) {
      connectionsGroup.remove(connectionsGroup.children[0]);
    }
    particles.length = 0;

    const locMap = new Map<string, GlobeLocation>();
    locations.forEach((l) => locMap.set(l.id, l));

    connections.forEach((conn, idx) => {
      const fromLoc = locMap.get(conn.from);
      const toLoc = locMap.get(conn.to);
      if (!fromLoc || !toLoc) return;

      const v1 = latLngToVector3(
        fromLoc.latitude,
        fromLoc.longitude,
        radius * 1.018,
      );
      const v2 = latLngToVector3(
        toLoc.latitude,
        toLoc.longitude,
        radius * 1.018,
      );

      const arcPoints = createCurvedArcPoints(
        v1,
        v2,
        radius,
        conn.arcHeight || 0.22,
      );
      const arcGeometry = new THREE.BufferGeometry().setFromPoints(arcPoints);

      const arcMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color(conn.color || "#38bdf8"),
        transparent: true,
        opacity: 0.5,
      });
      const arcLine = new THREE.Line(arcGeometry, arcMaterial);
      connectionsGroup.add(arcLine);

      const particleGeom = new THREE.SphereGeometry(radius * 0.012, 8, 8);
      const particleMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#ffffff"),
      });
      const particleMesh = new THREE.Mesh(particleGeom, particleMat);
      connectionsGroup.add(particleMesh);

      particles.push({
        mesh: particleMesh,
        points: arcPoints,
        progress: (idx * 0.22) % 1,
        speed: conn.speed || 0.8,
      });
    });
  }, [connections, locations, radius]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!threeRefs.current) return;
    threeRefs.current.isDragging = true;
    threeRefs.current.isAnimatingFocus = false;
    threeRefs.current.prevMousePos = { x: e.clientX, y: e.clientY };
    threeRefs.current.rotVelocity = { x: 0, y: 0 };
    threeRefs.current.lastInteractionTime = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!threeRefs.current || !containerRef.current) return;
    const state = threeRefs.current;
    const rect = containerRef.current.getBoundingClientRect();

    state.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    state.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    if (state.isDragging) {
      const deltaX = e.clientX - state.prevMousePos.x;
      const deltaY = e.clientY - state.prevMousePos.y;

      const rotSpeed = 0.005;
      const vx = deltaX * rotSpeed;
      const vy = deltaY * rotSpeed;

      const qY = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        vx,
      );
      const qX = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(1, 0, 0),
        vy,
      );
      state.globeGroup.quaternion.premultiply(qX).multiply(qY);

      state.rotVelocity = { x: vx, y: vy };
      state.prevMousePos = { x: e.clientX, y: e.clientY };
      state.lastInteractionTime = performance.now();
    } else {
      state.raycaster.setFromCamera(state.mouse, state.camera);

      // Check marker hits first (recursive for 3D pin parts)
      const markerHits = state.raycaster.intersectObjects(
        state.markersGroup.children,
        true,
      );
      if (markerHits.length > 0) {
        const hitData = markerHits[0].object.userData
          .locationData as GlobeLocation;
        if (hitData) {
          setHoveredLocation(hitData);
          setHoveredCountry(null);
          setHoverCoords(null);
          setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
          return;
        }
      }

      // Raycast to Earth surface for true geographic country identification
      const earthHits = state.raycaster.intersectObject(state.earthMesh, false);
      if (earthHits.length > 0) {
        const localHit = state.globeGroup.worldToLocal(
          earthHits[0].point.clone(),
        );
        const { latitude, longitude } = vector3ToLatLng(localHit, radius);
        setHoverCoords({ lat: latitude, lng: longitude });

        let foundCountry: CountryData | null = null;
        for (const country of countriesList) {
          if (isPointInCountry(longitude, latitude, country)) {
            foundCountry = country;
            break;
          }
        }

        if (foundCountry) {
          setHoveredCountry(foundCountry);
          setHoveredLocation(null);
          setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
          return;
        }
      }

      setHoveredLocation(null);
      setHoveredCountry(null);
      setHoverCoords(null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!threeRefs.current || !containerRef.current) return;
    const state = threeRefs.current;
    state.isDragging = false;
    state.lastInteractionTime = performance.now();

    const rect = containerRef.current.getBoundingClientRect();
    state.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    state.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    state.raycaster.setFromCamera(state.mouse, state.camera);

    const markerHits = state.raycaster.intersectObjects(
      state.markersGroup.children,
      true,
    );
    if (markerHits.length > 0) {
      const hitLocation = markerHits[0].object.userData
        .locationData as GlobeLocation;
      if (hitLocation) {
        setInternalSelectedLoc(hitLocation);
        if (onLocationSelect) onLocationSelect(hitLocation);
        focusOnCoordinates(hitLocation.latitude, hitLocation.longitude);
        return;
      }
    }

    if (hoveredCountry) {
      if (onCountrySelect) {
        onCountrySelect({
          id: hoveredCountry.id,
          name: hoveredCountry.name,
          iso2: hoveredCountry.iso2,
          iso3: hoveredCountry.iso3,
          continent: hoveredCountry.continent,
        });
      }
      if (hoveredCountry.centroid) {
        focusOnCoordinates(
          hoveredCountry.centroid[0],
          hoveredCountry.centroid[1],
        );
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (!enableZoom || !threeRefs.current) return;
    e.preventDefault();
    const zoomDelta = e.deltaY * 0.22;
    const minZoom = radius * 1.35;
    const maxZoom = radius * 3.8;

    threeRefs.current.targetZoomDistance = Math.min(
      maxZoom,
      Math.max(minZoom, threeRefs.current.targetZoomDistance + zoomDelta),
    );
    threeRefs.current.lastInteractionTime = performance.now();
  };

  return (
    <div
      className={`globe-container ${transparentBg ? "transparent-bg" : ""} ${className}`}
      ref={containerRef}
      style={{
        ...(transparentBg
          ? { background: "transparent", minHeight: "unset", borderRadius: 0 }
          : {}),
        ...style,
      }}
    >
      <style>{styles}</style>

      {/* 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="globe-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onWheel={handleWheel}
      />

      {/* Interactive Tooltip for Cities and Countries */}
      {showTooltips && (hoveredLocation || hoveredCountry) && (
        <div
          className="globe-tooltip"
          style={{
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y}px`,
          }}
        >
          {hoveredLocation ? (
            <>
              <div className="globe-tooltip-title">
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: hoveredLocation.color || "#38bdf8",
                    display: "inline-block",
                  }}
                />
                {hoveredLocation.name}
              </div>
              <div className="globe-tooltip-coords">
                {Math.abs(hoveredLocation.latitude).toFixed(2)}°
                {hoveredLocation.latitude >= 0 ? "N" : "S"},{" "}
                {Math.abs(hoveredLocation.longitude).toFixed(2)}°
                {hoveredLocation.longitude >= 0 ? "E" : "W"}
                {hoveredLocation.population &&
                  ` • Pop: ${hoveredLocation.population}`}
              </div>
            </>
          ) : (
            hoveredCountry && (
              <>
                <div className="globe-tooltip-title">
                  {hoveredCountry.name}{" "}
                  {hoveredCountry.iso2 && `(${hoveredCountry.iso2})`}
                </div>
                <div className="globe-tooltip-coords">
                  {hoveredCountry.continent}
                  {hoverCoords &&
                    ` • ${Math.abs(hoverCoords.lat).toFixed(1)}°${
                      hoverCoords.lat >= 0 ? "N" : "S"
                    }, ${Math.abs(hoverCoords.lng).toFixed(1)}°${
                      hoverCoords.lng >= 0 ? "E" : "W"
                    }`}
                </div>
              </>
            )
          )}
        </div>
      )}

      {/* Selected Location Card */}
      {showLocationCard && activeSelectedLoc && (
        <div className="globe-location-card">
          <span className="globe-badge">Selected Location</span>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h4
              style={{
                margin: 0,
                fontSize: "15px",
                color: "#ffffff",
                fontWeight: 600,
              }}
            >
              {activeSelectedLoc.name}
            </h4>
            <button
              onClick={() => setInternalSelectedLoc(null)}
              style={{
                background: "none",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              ✕
            </button>
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "11px",
              color: "#38bdf8",
              marginTop: "4px",
            }}
          >
            {activeSelectedLoc.latitude.toFixed(4)}° Lat,{" "}
            {activeSelectedLoc.longitude.toFixed(4)}° Lng
          </div>
          {activeSelectedLoc.description && (
            <p
              style={{
                fontSize: "12px",
                color: "#cbd5e1",
                margin: "8px 0 0 0",
                lineHeight: "1.4",
              }}
            >
              {activeSelectedLoc.description}
            </p>
          )}
        </div>
      )}

      {/* Geographic Preset HUD */}
      {showFloatingHud && (
        <div className="globe-floating-hud">
          <button
            className="globe-btn-hud"
            onClick={() => focusOnCoordinates(20, 0, 1000)}
            title="Atlantic & Europe Center"
          >
            Atlantic &bull; Europe
          </button>
          <button
            className="globe-btn-hud"
            onClick={() => focusOnCoordinates(24, 78, 1000)}
            title="India & Asia"
          >
            Asia &bull; India
          </button>
          <button
            className="globe-btn-hud"
            onClick={() => focusOnCoordinates(38, -95, 1000)}
            title="North America"
          >
            Americas
          </button>
          <button
            className="globe-btn-hud"
            onClick={() => focusOnCoordinates(-25, 133, 1000)}
            title="Oceania & Pacific"
          >
            Pacific &bull; Australia
          </button>
        </div>
      )}
    </div>
  );
});

export default function App() {
  const globeRef = useRef<GlobeRef>(null);

  const [locations, setLocations] =
    useState<GlobeLocation[]>(DEFAULT_LOCATIONS);
  const [connections] = useState<GlobeConnection[]>(DEFAULT_CONNECTIONS);
  const [selectedLocation, setSelectedLocation] =
    useState<GlobeLocation | null>(null);

  // Visual Layer Controls
  const [showBorders, setShowBorders] = useState(false);
  const [showClouds, setShowClouds] = useState(true);
  const [cloudOpacity, setCloudOpacity] = useState(0.35);
  const [sunIntensity, setSunIntensity] = useState(2.8);
  const [showAtmosphere, setShowAtmosphere] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [showLocations, setShowLocations] = useState(true);
  const [showConnections, setShowConnections] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);

  // Arbitrary Geographic Coordinate Pinning
  const [customName, setCustomName] = useState("Mumbai");
  const [customLat, setCustomLat] = useState("19.0760");
  const [customLng, setCustomLng] = useState("72.8777");

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    const lat = parseFloat(customLat);
    const lng = parseFloat(customLng);

    if (isNaN(lat) || isNaN(lng)) return;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return;

    const newLoc: GlobeLocation = {
      id: `loc-${Date.now()}`,
      name: customName || `Location (${lat}, ${lng})`,
      latitude: lat,
      longitude: lng,
      type: "location",
      color: "#38bdf8",
      description: `Custom coordinate pinned at [${lat.toFixed(4)}, ${lng.toFixed(4)}].`,
    };

    setLocations((prev) => [...prev, newLoc]);
    setSelectedLocation(newLoc);
    globeRef.current?.focusLocation(newLoc);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        minHeight: "100vh",
        background: "#000000",
        color: "#f8fafc",
        padding: "20px",
        boxSizing: "border-box",
        gap: "16px",
      }}
    >
      {/* Top Header */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          paddingBottom: "12px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "20px",
              fontWeight: 700,
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>🌍</span> NASA Blue Marble 3D Satellite Earth
          </h1>
          <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#94a3b8" }}>
            Real satellite imagery &bull; GeoJSON country recognition &bull;
            Water specular glint &amp; Great-circle arcs
          </p>
        </div>

        {/* Quick City Buttons */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {locations.slice(0, 5).map((loc) => (
            <button
              key={loc.id}
              onClick={() => {
                setSelectedLocation(loc);
                globeRef.current?.focusLocation(loc);
              }}
              style={{
                background:
                  selectedLocation?.id === loc.id
                    ? "#0284c7"
                    : "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "#ffffff",
                borderRadius: "6px",
                padding: "6px 11px",
                fontSize: "12px",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {loc.name}
            </button>
          ))}
        </div>
      </header>

      {/* Main Viewport Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) 300px",
          gap: "18px",
          flex: 1,
          minHeight: "640px",
        }}
      >
        {/* 3D Globe Canvas */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            minHeight: "640px",
            minWidth: 0,
          }}
        >
          <Globe
            ref={globeRef}
            locations={locations}
            connections={connections}
            selectedLocation={selectedLocation}
            onLocationSelect={(loc) => setSelectedLocation(loc)}
            showBorders={showBorders}
            showClouds={showClouds}
            cloudOpacity={cloudOpacity}
            sunIntensity={sunIntensity}
            showAtmosphere={showAtmosphere}
            showGrid={showGrid}
            showLocations={showLocations}
            showConnections={showConnections}
            autoRotate={autoRotate}
            radius={110}
          />
        </div>

        {/* Sidebar Controls */}
        <div
          style={{
            background: "rgba(10, 16, 28, 0.85)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "14px",
            padding: "18px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            overflowY: "auto",
          }}
        >
          {/* Visual Layer Toggles */}
          <div>
            <h4
              style={{
                margin: "0 0 12px 0",
                fontSize: "13px",
                color: "#e2e8f0",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Visual Layers &amp; Lighting
            </h4>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={showClouds}
                  onChange={(e) => setShowClouds(e.target.checked)}
                />
                High-Altitude NASA Clouds
              </label>

              {showClouds && (
                <div
                  style={{
                    marginLeft: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "11px",
                      color: "#94a3b8",
                    }}
                  >
                    <span>Cloud Opacity</span>
                    <span>{Math.round(cloudOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="0.8"
                    step="0.05"
                    value={cloudOpacity}
                    onChange={(e) =>
                      setCloudOpacity(parseFloat(e.target.value))
                    }
                    style={{ width: "100%", accentColor: "#38bdf8" }}
                  />
                </div>
              )}

              <div
                style={{ display: "flex", flexDirection: "column", gap: "4px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "11px",
                    color: "#94a3b8",
                  }}
                >
                  <span>Sun Intensity &amp; Water Glint</span>
                  <span>{sunIntensity.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="5.0"
                  step="0.2"
                  value={sunIntensity}
                  onChange={(e) => setSunIntensity(parseFloat(e.target.value))}
                  style={{ width: "100%", accentColor: "#38bdf8" }}
                />
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={showAtmosphere}
                  onChange={(e) => setShowAtmosphere(e.target.checked)}
                />
                Subtle Rayleigh Atmospheric Limb
              </label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={showBorders}
                  onChange={(e) => setShowBorders(e.target.checked)}
                />
                Vector Country Borders (GeoJSON)
              </label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={showLocations}
                  onChange={(e) => setShowLocations(e.target.checked)}
                />
                Geographic City Markers
              </label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={showConnections}
                  onChange={(e) => setShowConnections(e.target.checked)}
                />
                Great-Circle Flight Arcs
              </label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                />
                15° Lat/Lng Graticule Grid
              </label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={autoRotate}
                  onChange={(e) => setAutoRotate(e.target.checked)}
                />
                Planetary Auto-Rotation
              </label>
            </div>
          </div>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              margin: 0,
            }}
          />

          {/* Arbitrary Coordinate Pinner */}
          <div>
            <h4
              style={{
                margin: "0 0 6px 0",
                fontSize: "13px",
                color: "#e2e8f0",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Pin Any Coordinate
            </h4>
            <p
              style={{
                margin: "0 0 10px 0",
                fontSize: "11px",
                color: "#94a3b8",
              }}
            >
              Mathematically converted from latitude &amp; longitude:
            </p>

            <form
              onSubmit={handleAddLocation}
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Location Name"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "6px",
                  padding: "7px 10px",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  type="number"
                  step="any"
                  value={customLat}
                  onChange={(e) => setCustomLat(e.target.value)}
                  placeholder="Latitude (-90 to 90)"
                  style={{
                    width: "50%",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "6px",
                    padding: "7px 10px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <input
                  type="number"
                  step="any"
                  value={customLng}
                  onChange={(e) => setCustomLng(e.target.value)}
                  placeholder="Longitude (-180 to 180)"
                  style={{
                    width: "50%",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "6px",
                    padding: "7px 10px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  background:
                    "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 12px",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "12px",
                  cursor: "pointer",
                  marginTop: "4px",
                }}
              >
                + Project to Globe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
