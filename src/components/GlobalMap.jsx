"use client";

import { useEffect, useRef } from "react";

const markers = [
  { name: "New Delhi, India (HQ)", lat: 28.6139, lng: 77.209, color: "#F59E0B", radius: 12, hq: true },
  { name: "United States", lat: 39.5, lng: -98.35, color: "#38BDF8", radius: 10 },
  { name: "United Kingdom", lat: 55.37, lng: -3.43, color: "#38BDF8", radius: 9 },
  { name: "Europe", lat: 50.1, lng: 10.4, color: "#38BDF8", radius: 9 },
  { name: "MENA (Dubai)", lat: 25.2, lng: 55.27, color: "#38BDF8", radius: 10 },
  { name: "Thailand", lat: 15.87, lng: 100.99, color: "#38BDF8", radius: 8 },
  { name: "Vietnam", lat: 14.06, lng: 108.27, color: "#38BDF8", radius: 8 },
  { name: "Indonesia", lat: -0.79, lng: 113.92, color: "#38BDF8", radius: 8 },
  { name: "Malaysia", lat: 4.21, lng: 108.96, color: "#38BDF8", radius: 8 },
];

export function GlobalMap() {
  const mapRef = useRef(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    if (instanceRef.current) return;
    // Guard against double-init (React StrictMode)
    if (mapRef.current?._leaflet_id) return;

    import("leaflet").then((L) => {
      const Leaflet = L.default;
      if (mapRef.current?._leaflet_id) return; // re-check after async

      // Inject CSS if not already present
      if (!document.getElementById("leaflet-css")) {
        const link = document.createElement("link");
        link.id = "leaflet-css";
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
      }

      const map = Leaflet.map(mapRef.current, {
        center: [20, 20],
        zoom: 2,
        minZoom: 2,
        maxZoom: 5,
        scrollWheelZoom: false,
        zoomControl: true,
      });

      instanceRef.current = map;

      Leaflet.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution: "&copy; CARTO",
          subdomains: "abcd",
          maxZoom: 20,
        }
      ).addTo(map);

      markers.forEach((m) => {
        const circle = Leaflet.circleMarker([m.lat, m.lng], {
          radius: m.radius,
          color: m.color,
          fillColor: m.color,
          fillOpacity: 0.9,
          weight: m.hq ? 3 : 2,
        }).addTo(map);

        const label = m.hq
          ? `<strong>${m.name}</strong><br/><span style="color:#6B7280;font-size:11px">Headquarters</span>`
          : `<strong>${m.name}</strong>`;

        circle.bindTooltip(label, { direction: "top", opacity: 1 });
      });
    });

    return () => {
      if (instanceRef.current) {
        instanceRef.current.remove();
        instanceRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapRef}
      style={{ height: "440px", width: "100%", borderRadius: "16px", background: "#0F172A" }}
    />
  );
}
