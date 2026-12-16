"use client";

import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Minus, Plus } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

export function ContactMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const [zoom, setZoom] = useState(13);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const { lat, lng, label } = SITE_CONFIG.contact.coordinates;
    const map = L.map(containerRef.current, {
      center: [lat, lng],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    const customIcon = L.divIcon({
      className: "agdal-map-pin",
      html: `<div style="display:flex;align-items:center;gap:6px;background:#071426;color:#fff;padding:5px 10px;border-radius:10px;border:1.5px solid #F2B544;box-shadow:0 6px 18px rgba(0,0,0,.45);white-space:nowrap;font-family:sans-serif;font-size:11px;font-weight:700;">
        <span style="width:8px;height:8px;border-radius:999px;background:#F2B544;display:inline-block;"></span>
        <span>${label}</span>
      </div>`,
      iconSize: [140, 30],
      iconAnchor: [70, 15],
    });

    L.marker([lat, lng], { icon: customIcon }).addTo(map);
    map.on("zoomend", () => setZoom(map.getZoom()));
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const handleZoom = (delta: number) => {
    if (!mapRef.current) return;
    mapRef.current.setZoom(zoom + delta);
  };

  return (
    <div className="relative w-full h-[126px] rounded-xl overflow-hidden border border-white/15 bg-[#DCE6F2]">
      <div ref={containerRef} className="w-full h-full z-0" />
      <div className="absolute right-2 bottom-2 z-[400] flex flex-col rounded-lg overflow-hidden border border-black/15 bg-white text-[#0A1230] shadow-md">
        <button
          type="button"
          onClick={() => handleZoom(1)}
          aria-label="Zoomer sur la carte"
          className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 border-b border-slate-200 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => handleZoom(-1)}
          aria-label="Dézoomer sur la carte"
          className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
