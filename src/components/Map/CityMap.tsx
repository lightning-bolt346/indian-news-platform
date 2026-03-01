import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useAppStore } from '../../stores/appStore';
import type { Incident } from '../../types';

const DARK_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

export function CityMap() {
    const mapContainer = useRef<HTMLDivElement>(null);
    const mapRef = useRef<maplibregl.Map | null>(null);
    const markersRef = useRef<maplibregl.Marker[]>([]);
    const { mapCenter, mapZoom, incidents, setSelectedIncident, layerVisibility } = useAppStore();
    const [isLoaded, setIsLoaded] = useState(false);

    // Initialize map
    useEffect(() => {
        if (!mapContainer.current || mapRef.current) return;

        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: DARK_STYLE,
            center: [78.5, 22.5],
            zoom: 4.5,
            minZoom: 3,
            maxZoom: 18,
            attributionControl: false,
        });

        map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
        map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');

        map.on('load', () => {
            setIsLoaded(true);
        });

        mapRef.current = map;

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, []);

    // Fly to on city change
    useEffect(() => {
        if (!mapRef.current) return;
        mapRef.current.flyTo({
            center: [mapCenter.lon, mapCenter.lat],
            zoom: mapZoom,
            duration: 1500,
            essential: true,
        });
    }, [mapCenter, mapZoom]);

    // Update markers
    useEffect(() => {
        if (!mapRef.current || !isLoaded) return;

        // Clear existing
        markersRef.current.forEach(m => m.remove());
        markersRef.current = [];

        if (!layerVisibility.recentIncidents) return;

        incidents.forEach((incident: Incident) => {
            const el = document.createElement('div');
            el.className = `map-marker ${incident.severity}`;
            el.title = incident.headline;

            // Size by severity
            const sizes: Record<string, number> = { critical: 16, high: 13, medium: 11, low: 9, info: 8 };
            const size = sizes[incident.severity] || 10;
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;

            const marker = new maplibregl.Marker({ element: el })
                .setLngLat([incident.lon, incident.lat])
                .addTo(mapRef.current!);

            el.addEventListener('click', (e) => {
                e.stopPropagation();
                setSelectedIncident(incident);
            });

            // Popup on hover
            const popup = new maplibregl.Popup({
                closeButton: false,
                closeOnClick: false,
                offset: 12,
                maxWidth: '280px',
            });

            el.addEventListener('mouseenter', () => {
                const html = `
          <div style="font-size:12px;">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              <span class="severity-badge severity-${incident.severity}">${incident.severity.toUpperCase()}</span>
              <span style="color:#64748b;font-size:10px;">${incident.sourceName}</span>
            </div>
            <div style="font-weight:600;line-height:1.3;margin-bottom:3px;">${incident.headline.slice(0, 100)}${incident.headline.length > 100 ? '...' : ''}</div>
            <div style="color:#94a3b8;font-size:10px;">📍 ${incident.areaName || incident.wardName || ''}, ${incident.city}</div>
          </div>
        `;
                popup.setLngLat([incident.lon, incident.lat]).setHTML(html).addTo(mapRef.current!);
            });

            el.addEventListener('mouseleave', () => {
                popup.remove();
            });

            markersRef.current.push(marker);
        });
    }, [incidents, isLoaded, layerVisibility.recentIncidents, setSelectedIncident]);

    return (
        <div className="relative w-full h-full">
            <div ref={mapContainer} className="w-full h-full" />
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'var(--color-bg-primary)' }}>
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-10 h-10 rounded-full border-2 border-t-[var(--color-accent-saffron)] animate-spin" style={{ borderColor: 'var(--color-border)' }} />
                        <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Loading map…</span>
                    </div>
                </div>
            )}
        </div>
    );
}
