import type { Language } from '../types';

type TranslationKey =
    | 'appName' | 'tagline' | 'citySelector' | 'allCities' | 'timeRange'
    | 'layers' | 'share' | 'settings' | 'citySafetyIndex' | 'aiBrief'
    | 'liveIncidents' | 'activeAlerts' | 'signalAnomalies' | 'noAlerts'
    | 'noIncidents' | 'noAnomalies' | 'minutesAgo' | 'hoursAgo' | 'daysAgo'
    | 'justNow' | 'source' | 'severity' | 'category' | 'location'
    | 'nearbyInfra' | 'areaContext' | 'relatedNews' | 'shareStory'
    | 'wardScore' | 'historicalIncidents' | 'dataFreshness' | 'lastUpdated'
    | 'crimeHotspots' | 'recentIncidents' | 'policeStations' | 'hospitals'
    | 'fireStations' | 'protests' | 'weatherAlerts' | 'fireDetections'
    | 'earthquakes' | 'internetShutdowns' | 'trend' | 'rising' | 'falling'
    | 'stable' | 'above_normal' | 'close' | 'incidentDetails'
    | 'score' | 'safe' | 'moderate' | 'elevated' | 'high' | 'critical';

const translations: Record<Language, Record<TranslationKey, string>> = {
    en: {
        appName: 'NagarDrishti',
        tagline: 'Real-time urban intelligence for Bharat',
        citySelector: 'Select City',
        allCities: 'All India',
        timeRange: 'Time Range',
        layers: 'Layers',
        share: 'Share',
        settings: 'Settings',
        citySafetyIndex: 'City Safety Index',
        aiBrief: 'AI Intelligence Brief',
        liveIncidents: 'Live Incidents',
        activeAlerts: 'Active Alerts',
        signalAnomalies: 'Signal Anomalies',
        noAlerts: 'No active alerts',
        noIncidents: 'No incidents in this timeframe',
        noAnomalies: 'No anomalies detected',
        minutesAgo: 'm ago',
        hoursAgo: 'h ago',
        daysAgo: 'd ago',
        justNow: 'Just now',
        source: 'Source',
        severity: 'Severity',
        category: 'Category',
        location: 'Location',
        nearbyInfra: 'Nearby Infrastructure',
        areaContext: 'Area Context',
        relatedNews: 'Related News',
        shareStory: 'Share Intelligence Story',
        wardScore: 'Ward Score',
        historicalIncidents: 'incidents in 30 days',
        dataFreshness: 'Data Freshness',
        lastUpdated: 'Last updated',
        crimeHotspots: 'Crime Hotspots',
        recentIncidents: 'Recent Incidents',
        policeStations: 'Police Stations',
        hospitals: 'Hospitals',
        fireStations: 'Fire Stations',
        protests: 'Protests & Unrest',
        weatherAlerts: 'Weather Alerts',
        fireDetections: 'Fire Detections',
        earthquakes: 'Earthquakes',
        internetShutdowns: 'Internet Shutdowns',
        trend: 'Trend',
        rising: 'Rising',
        falling: 'Falling',
        stable: 'Stable',
        above_normal: 'above normal',
        close: 'Close',
        incidentDetails: 'Incident Details',
        score: 'Score',
        safe: 'Safe',
        moderate: 'Moderate',
        elevated: 'Elevated',
        high: 'High',
        critical: 'Critical',
    },
    hi: {
        appName: 'नगर दृष्टि',
        tagline: 'भारत के शहरों के लिए रियल-टाइम शहरी सूचना',
        citySelector: 'शहर चुनें',
        allCities: 'संपूर्ण भारत',
        timeRange: 'समय सीमा',
        layers: 'परतें',
        share: 'शेयर',
        settings: 'सेटिंग्स',
        citySafetyIndex: 'शहर सुरक्षा सूचकांक',
        aiBrief: 'AI खुफिया संक्षेप',
        liveIncidents: 'लाइव घटनाएं',
        activeAlerts: 'सक्रिय अलर्ट',
        signalAnomalies: 'सिग्नल विसंगतियां',
        noAlerts: 'कोई सक्रिय अलर्ट नहीं',
        noIncidents: 'इस समय सीमा में कोई घटना नहीं',
        noAnomalies: 'कोई विसंगति नहीं',
        minutesAgo: 'मिनट पहले',
        hoursAgo: 'घंटे पहले',
        daysAgo: 'दिन पहले',
        justNow: 'अभी',
        source: 'स्रोत',
        severity: 'गंभीरता',
        category: 'श्रेणी',
        location: 'स्थान',
        nearbyInfra: 'आस-पास का बुनियादी ढांचा',
        areaContext: 'क्षेत्र संदर्भ',
        relatedNews: 'संबंधित समाचार',
        shareStory: 'इंटेलिजेंस स्टोरी शेयर करें',
        wardScore: 'वार्ड स्कोर',
        historicalIncidents: '30 दिनों में घटनाएं',
        dataFreshness: 'डेटा अपडेट स्थिति',
        lastUpdated: 'अंतिम अपडेट',
        crimeHotspots: 'अपराध हॉटस्पॉट',
        recentIncidents: 'हाल की घटनाएं',
        policeStations: 'पुलिस थाने',
        hospitals: 'अस्पताल',
        fireStations: 'अग्निशमन केंद्र',
        protests: 'विरोध और अशांति',
        weatherAlerts: 'मौसम चेतावनी',
        fireDetections: 'आग की पहचान',
        earthquakes: 'भूकंप',
        internetShutdowns: 'इंटरनेट शटडाउन',
        trend: 'रुझान',
        rising: 'बढ़ रहा है',
        falling: 'घट रहा है',
        stable: 'स्थिर',
        above_normal: 'सामान्य से अधिक',
        close: 'बंद करें',
        incidentDetails: 'घटना विवरण',
        score: 'स्कोर',
        safe: 'सुरक्षित',
        moderate: 'मध्यम',
        elevated: 'बढ़ा हुआ',
        high: 'उच्च',
        critical: 'गंभीर',
    },
};

export function t(key: TranslationKey, lang: Language): string {
    return translations[lang][key] || translations.en[key] || key;
}

export function formatTimeAgo(date: Date, lang: Language): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMin < 1) return t('justNow', lang);
    if (diffMin < 60) return `${diffMin}${t('minutesAgo', lang)}`;
    if (diffHrs < 24) return `${diffHrs}${t('hoursAgo', lang)}`;
    return `${diffDays}${t('daysAgo', lang)}`;
}
