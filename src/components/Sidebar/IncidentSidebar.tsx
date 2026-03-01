import { useAppStore } from '../../stores/appStore';
import { t, formatTimeAgo } from '../../i18n/translations';
import { CATEGORY_LABELS, SEVERITY_LABELS } from '../../types';
import { X, MapPin, Clock, Newspaper, Shield, ExternalLink } from 'lucide-react';
import type { NearbyInfrastructure } from '../../types';

// Mock nearby infrastructure for demo
const MOCK_NEARBY: Record<string, NearbyInfrastructure[]> = {
    'Jahangirpuri': [
        { name: 'Jahangirpuri Metro Station', type: 'metro_station', distance: '0.3 km', icon: '🚇' },
        { name: 'Sanjay Gandhi Memorial Hospital', type: 'hospital', distance: '1.2 km', icon: '🏥' },
        { name: 'Jahangirpuri Police Station', type: 'police_station', distance: '0.8 km', icon: '👮' },
    ],
    'Dharavi': [
        { name: 'Sion Hospital', type: 'hospital', distance: '1.1 km', icon: '🏥' },
        { name: 'Dharavi Police Station', type: 'police_station', distance: '0.5 km', icon: '👮' },
        { name: 'Mahim Fire Station', type: 'fire_station', distance: '1.8 km', icon: '🚒' },
    ],
};

export function IncidentSidebar() {
    const { selectedIncident, isSidebarOpen, setSelectedIncident, language } = useAppStore();

    if (!isSidebarOpen || !selectedIncident) return null;

    const incident = selectedIncident;
    const cat = CATEGORY_LABELS[incident.category];
    const headline = language === 'hi' && incident.headlineHindi ? incident.headlineHindi : incident.headline;
    const nearby = MOCK_NEARBY[incident.wardName || incident.areaName || ''] || [
        { name: 'Nearest Police Station', type: 'police_station' as const, distance: '1.5 km', icon: '👮' },
        { name: 'Nearest Hospital', type: 'hospital' as const, distance: '2.1 km', icon: '🏥' },
        { name: 'Nearest Fire Station', type: 'fire_station' as const, distance: '2.8 km', icon: '🚒' },
    ];

    return (
        <div className="fixed inset-y-0 right-0 w-[400px] max-w-full z-[60] animate-slide-in-right" style={{ background: 'var(--color-bg-primary)', borderLeft: '1px solid var(--color-border)' }}>
            <div className="h-full flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex items-center gap-2">
                        <span className="text-lg">{cat?.icon}</span>
                        <span className={`severity-badge severity-${incident.severity}`}>
                            {SEVERITY_LABELS[language][incident.severity]}
                        </span>
                        <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                            {language === 'hi' ? cat?.hi : cat?.en}
                        </span>
                    </div>
                    <button onClick={() => setSelectedIncident(null)} className="p-1 rounded-lg transition-colors hover:bg-[var(--color-bg-surface-2)]">
                        <X size={18} style={{ color: 'var(--color-text-muted)' }} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {/* Headline */}
                    <h2 className="text-base font-semibold leading-snug" style={{
                        fontFamily: language === 'hi' && incident.headlineHindi ? 'var(--font-family-hindi)' : 'inherit',
                    }}>
                        {headline}
                    </h2>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-3 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        <div className="flex items-center gap-1">
                            <MapPin size={12} />
                            <span>{incident.areaName || incident.wardName || ''}, {incident.city}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock size={12} />
                            <span>{formatTimeAgo(incident.publishedAt, language)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Newspaper size={12} />
                            <span>{incident.sourceName}</span>
                            <span className={`tier-badge tier-${incident.sourceTier}`}>T{incident.sourceTier}</span>
                        </div>
                    </div>

                    {/* Summary */}
                    {incident.summary && (
                        <div className="p-3 rounded-lg" style={{ background: 'var(--color-bg-surface)' }}>
                            <h3 className="text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--color-text-muted)' }}>
                                Summary
                            </h3>
                            <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                                {incident.summary}
                            </p>
                        </div>
                    )}

                    {/* IPC Section */}
                    {incident.ipcSection && (
                        <div className="flex items-center gap-2 text-xs">
                            <Shield size={12} style={{ color: 'var(--color-accent-saffron)' }} />
                            <span style={{ color: 'var(--color-text-muted)' }}>IPC Section:</span>
                            <span className="font-mono font-semibold" style={{ color: 'var(--color-accent-saffron)' }}>{incident.ipcSection}</span>
                        </div>
                    )}

                    {/* Nearby Infrastructure */}
                    <div className="p-3 rounded-lg" style={{ background: 'var(--color-bg-surface)' }}>
                        <h3 className="text-[10px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>
                            {t('nearbyInfra', language)}
                        </h3>
                        <div className="space-y-2">
                            {nearby.map((item, i) => (
                                <div key={i} className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-2">
                                        <span>{item.icon}</span>
                                        <span style={{ color: 'var(--color-text-secondary)' }}>{item.name}</span>
                                    </div>
                                    <span className="font-mono" style={{ color: 'var(--color-text-muted)' }}>{item.distance}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Area Context */}
                    <div className="p-3 rounded-lg" style={{ background: 'var(--color-bg-surface)' }}>
                        <h3 className="text-[10px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-muted)' }}>
                            {t('areaContext', language)}
                        </h3>
                        <div className="space-y-1.5 text-xs">
                            <div className="flex justify-between">
                                <span style={{ color: 'var(--color-text-muted)' }}>Ward</span>
                                <span style={{ color: 'var(--color-text-secondary)' }}>{incident.wardName || incident.areaName || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span style={{ color: 'var(--color-text-muted)' }}>City</span>
                                <span style={{ color: 'var(--color-text-secondary)' }}>{incident.city}, {incident.state}</span>
                            </div>
                            <div className="flex justify-between">
                                <span style={{ color: 'var(--color-text-muted)' }}>Coordinates</span>
                                <span className="font-mono" style={{ color: 'var(--color-text-secondary)' }}>{incident.lat.toFixed(4)}, {incident.lon.toFixed(4)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span style={{ color: 'var(--color-text-muted)' }}>{t('historicalIncidents', language)}</span>
                                <span className="font-mono" style={{ color: 'var(--color-text-secondary)' }}>{Math.floor(Math.random() * 40) + 5}</span>
                            </div>
                        </div>
                    </div>

                    {/* Keywords */}
                    {incident.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {incident.keywords.map((kw, i) => (
                                <span key={i} className="px-2 py-0.5 text-[10px] rounded-full" style={{
                                    background: 'var(--color-bg-surface-2)',
                                    color: 'var(--color-text-muted)',
                                    border: '1px solid var(--color-border)',
                                }}>
                                    {kw}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Share button */}
                    <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all hover:opacity-90" style={{
                        background: 'linear-gradient(135deg, #f97316, #dc2626)',
                        color: 'white',
                    }}>
                        <ExternalLink size={14} />
                        {t('shareStory', language)}
                    </button>
                </div>
            </div>
        </div>
    );
}
