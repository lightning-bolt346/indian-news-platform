import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language, TimeRange, Incident, CSIScore, ActiveAlert, AnomalyDetection, DataSourceStatus } from '../types';
import { MOCK_CSI_SCORES, MOCK_ALERTS, MOCK_ANOMALIES, MOCK_AI_BRIEFS, MOCK_DATA_SOURCES } from '../data/mock-data';
import { EXPANDED_CITIES } from '../data/expandedCities';

interface LayerVisibility {
    crimeHotspots: boolean;
    recentIncidents: boolean;
    policeStations: boolean;
    hospitals: boolean;
    fireStations: boolean;
    protests: boolean;
    weatherAlerts: boolean;
    fireDetections: boolean;
    earthquakes: boolean;
    internetShutdowns: boolean;
}

interface AppState {
    selectedCity: string | null;
    timeRange: TimeRange;
    language: Language;
    mapCenter: { lat: number; lon: number };
    mapZoom: number;
    incidents: Incident[];
    csiScores: CSIScore[];
    alerts: ActiveAlert[];
    anomalies: AnomalyDetection[];
    dataSources: DataSourceStatus[];
    selectedIncident: Incident | null;
    isPanelOpen: boolean;
    isSidebarOpen: boolean;
    isMobileMenuOpen: boolean;
    layerVisibility: LayerVisibility;
    isLoadingIncidents: boolean;

    setSelectedCity: (cityId: string | null) => void;
    setTimeRange: (range: TimeRange) => void;
    setLanguage: (lang: Language) => void;
    setMapView: (center: { lat: number; lon: number }, zoom: number) => void;
    setSelectedIncident: (incident: Incident | null) => void;
    togglePanel: () => void;
    toggleSidebar: () => void;
    setMobileMenuOpen: (open: boolean) => void;
    toggleLayer: (layerId: keyof LayerVisibility) => void;
    getAIBrief: (city: string) => { en: string; hi: string } | undefined;
    getFilteredIncidents: () => Incident[];
    getCityCSI: (city: string) => CSIScore | undefined;
    fetchIncidents: () => Promise<void>;
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            selectedCity: null,
            timeRange: '24h',
            language: 'en',
            mapCenter: { lat: 21.0, lon: 80.0 },
            mapZoom: 4,
            incidents: [],
            csiScores: MOCK_CSI_SCORES,
            alerts: MOCK_ALERTS,
            anomalies: MOCK_ANOMALIES,
            dataSources: MOCK_DATA_SOURCES,
            selectedIncident: null,
            isPanelOpen: true,
            isSidebarOpen: false,
            isMobileMenuOpen: false,
            isLoadingIncidents: false,
            layerVisibility: {
                crimeHotspots: true,
                recentIncidents: true,
                policeStations: false,
                hospitals: false,
                fireStations: false,
                protests: true,
                weatherAlerts: true,
                fireDetections: false,
                earthquakes: false,
                internetShutdowns: true,
            },

            setSelectedCity: (cityId) => {
                if (!cityId) {
                    set({ selectedCity: null, mapCenter: { lat: 21.0, lon: 80.0 }, mapZoom: 4 });
                    return;
                }
                const city = EXPANDED_CITIES.find(c => c.id === cityId);
                if (city) {
                    set({ selectedCity: cityId, mapCenter: { lat: city.lat, lon: city.lon }, mapZoom: city.zoom });
                }
            },

            setTimeRange: (range) => set({ timeRange: range }),
            setLanguage: (lang) => set({ language: lang }),
            setMapView: (center, zoom) => set({ mapCenter: center, mapZoom: zoom }),
            setSelectedIncident: (incident) => set({ selectedIncident: incident, isSidebarOpen: !!incident }),
            togglePanel: () => set(s => ({ isPanelOpen: !s.isPanelOpen })),
            toggleSidebar: () => set(s => ({ isSidebarOpen: !s.isSidebarOpen })),
            setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
            toggleLayer: (layerId) => set(s => ({
                layerVisibility: { ...s.layerVisibility, [layerId]: !s.layerVisibility[layerId] },
            })),

            getAIBrief: (city) => MOCK_AI_BRIEFS[city],

            getFilteredIncidents: () => {
                const { incidents, selectedCity, timeRange } = get();
                let filtered = [...incidents];
                if (selectedCity) {
                    const city = EXPANDED_CITIES.find(c => c.id === selectedCity);
                    if (city) filtered = filtered.filter(i => i.city === city.name);
                }
                const now = new Date();
                const ms: Record<TimeRange, number> = { '1h': 36e5, '6h': 216e5, '24h': 864e5, '7d': 6048e5 };
                const cutoff = new Date(now.getTime() - ms[timeRange]);
                filtered = filtered.filter(i => new Date(i.publishedAt) >= cutoff);
                const ord = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };
                filtered.sort((a, b) => (ord[a.severity] - ord[b.severity]) || (new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()));
                return filtered;
            },

            getCityCSI: (city) => get().csiScores.find(c => c.city.toLowerCase() === city.toLowerCase()),

            fetchIncidents: async () => {
                set({ isLoadingIncidents: true });
                try {
                    // Appending timestamp to prevent over-aggressive caching in dev
                    const res = await fetch(`/data/generated/latest-incidents.json?t=${Date.now()}`);
                    if (res.ok) {
                        const data = await res.json();
                        set({ incidents: data, isLoadingIncidents: false });
                    } else {
                        console.warn("Could not fetch real-time incidents, falling back to empty.");
                        set({ isLoadingIncidents: false, incidents: [] });
                    }
                } catch (e) {
                    console.error("Fetch incidents failed:", e);
                    set({ isLoadingIncidents: false });
                }
            }
        }),
        {
            name: 'nagardrishti-storage', // name of the item in the storage (must be unique)
            partialize: (state) => ({
                selectedCity: state.selectedCity,
                language: state.language,
                timeRange: state.timeRange,
                layerVisibility: state.layerVisibility
            }), // Only save these fields
            onRehydrateStorage: () => (state) => {
                // When loaded, refetch map center if city is selected
                if (state && state.selectedCity) {
                    const city = EXPANDED_CITIES.find(c => c.id === state.selectedCity);
                    if (city) {
                        state.setMapView({ lat: city.lat, lon: city.lon }, city.zoom);
                    }
                }
            }
        }
    )
);
