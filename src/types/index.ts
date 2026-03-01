// ============================================
// NagarDrishti — Core Type Definitions
// ============================================

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type IncidentCategory =
    | 'crime_violent'
    | 'crime_property'
    | 'crime_cyber'
    | 'riot_communal'
    | 'disaster_natural'
    | 'disaster_manmade'
    | 'infrastructure_failure'
    | 'public_health'
    | 'protest_peaceful'
    | 'protest_violent'
    | 'police_action'
    | 'judicial_action'
    | 'political_event';

export type Language = 'en' | 'hi';

export type TimeRange = '1h' | '6h' | '24h' | '7d';

export interface Incident {
    id: string;
    headline: string;
    headlineHindi?: string;
    summary?: string;
    category: IncidentCategory;
    severity: Severity;
    confidence: number;
    city: string;
    state: string;
    wardName?: string;
    areaName?: string;
    lat: number;
    lon: number;
    publishedAt: Date;
    sourceName: string;
    sourceUrl?: string;
    sourceTier: 1 | 2 | 3 | 4;
    sourceLanguage: Language;
    ipcSection?: string;
    keywords: string[];
    isStateAffiliated: boolean;
}

export interface CityConfig {
    id: string;
    name: string;
    nameHindi: string;
    state: string;
    lat: number;
    lon: number;
    zoom: number;
    population: number;
    tier: 1 | 2 | 3;
    policeTwitter?: string;
}

export interface CSIScore {
    city: string;
    score: number;
    componentBaseline: number;
    componentVelocity: number;
    componentInfra: number;
    componentUnrest: number;
    componentWeather: number;
    trend: 'rising' | 'falling' | 'stable';
    computedAt: Date;
}

export interface ActiveAlert {
    id: string;
    type: 'weather' | 'internet_shutdown' | 'curfew' | 'bandh' | 'section144' | 'disaster' | 'health';
    title: string;
    titleHindi?: string;
    description: string;
    city?: string;
    state?: string;
    district?: string;
    severity: Severity;
    isActive: boolean;
    startedAt: Date;
    icon: string;
}

export interface WardScore {
    wardId: string;
    wardName: string;
    city: string;
    score: number;
    incidentCount24h: number;
    boundary?: GeoJSON.Polygon;
}

export interface AnomalyDetection {
    id: string;
    city: string;
    signalType: string;
    zScore: number;
    severity: Severity;
    description: string;
    descriptionHindi?: string;
    detectedAt: Date;
}

export interface LayerGroup {
    id: string;
    name: string;
    nameHindi: string;
    icon: string;
    layers: LayerConfig[];
    visible: boolean;
}

export interface LayerConfig {
    id: string;
    name: string;
    nameHindi: string;
    visible: boolean;
    minZoom?: number;
}

export interface NearbyInfrastructure {
    name: string;
    type: 'police_station' | 'hospital' | 'fire_station' | 'metro_station' | 'school' | 'slum_zone';
    distance: string;
    icon: string;
}

export interface DataSourceStatus {
    id: string;
    name: string;
    status: 'live' | 'stale' | 'offline';
    lastUpdate: Date;
    icon: string;
}

export const SEVERITY_COLORS: Record<Severity, string> = {
    critical: '#dc2626',
    high: '#f97316',
    medium: '#eab308',
    low: '#22c55e',
    info: '#3b82f6',
};

export const SEVERITY_LABELS: Record<Language, Record<Severity, string>> = {
    en: {
        critical: 'CRITICAL',
        high: 'HIGH',
        medium: 'MEDIUM',
        low: 'LOW',
        info: 'INFO',
    },
    hi: {
        critical: 'अत्यंत गंभीर',
        high: 'गंभीर',
        medium: 'मध्यम',
        low: 'सामान्य',
        info: 'सूचना',
    },
};

export const CATEGORY_LABELS: Record<IncidentCategory, { en: string; hi: string; icon: string }> = {
    crime_violent: { en: 'Violent Crime', hi: 'हिंसक अपराध', icon: '🔴' },
    crime_property: { en: 'Property Crime', hi: 'संपत्ति अपराध', icon: '🟠' },
    crime_cyber: { en: 'Cyber Crime', hi: 'साइबर अपराध', icon: '💻' },
    riot_communal: { en: 'Communal Incident', hi: 'सांप्रदायिक घटना', icon: '⚠️' },
    disaster_natural: { en: 'Natural Disaster', hi: 'प्राकृतिक आपदा', icon: '🌊' },
    disaster_manmade: { en: 'Man-made Disaster', hi: 'मानव निर्मित आपदा', icon: '🔥' },
    infrastructure_failure: { en: 'Infrastructure Failure', hi: 'बुनियादी ढांचा विफलता', icon: '🏗️' },
    public_health: { en: 'Public Health', hi: 'सार्वजनिक स्वास्थ्य', icon: '🏥' },
    protest_peaceful: { en: 'Peaceful Protest', hi: 'शांतिपूर्ण विरोध', icon: '📢' },
    protest_violent: { en: 'Violent Protest', hi: 'हिंसक विरोध', icon: '🔥' },
    police_action: { en: 'Police Action', hi: 'पुलिस कार्रवाई', icon: '👮' },
    judicial_action: { en: 'Judicial Action', hi: 'न्यायिक कार्रवाई', icon: '⚖️' },
    political_event: { en: 'Political Event', hi: 'राजनीतिक घटना', icon: '🏛️' },
};
