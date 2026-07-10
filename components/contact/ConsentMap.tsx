"use client";
import { MapPin } from "lucide-react";
import { useState } from "react";
export function ConsentMap() { const [loaded,setLoaded]=useState(false); return <div className="map-wrap">{loaded ? <iframe title="OpenStreetMap – Gaststätte Luciano" src="https://www.openstreetmap.org/export/embed.html?bbox=9.105%2C49.958%2C9.13%2C49.973&layer=mapnik&marker=49.9658%2C9.1174" loading="lazy" /> : <><div className="map-placeholder" aria-hidden="true"><div className="map-road one"/><div className="map-road two"/><MapPin /></div><button onClick={() => setLoaded(true)}>Karte von OpenStreetMap laden<span>Erst nach Ihrem Klick wird eine Verbindung hergestellt.</span></button></>}</div>; }
