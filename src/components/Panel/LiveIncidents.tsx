import { useMemo } from 'react';
import { useAppStore } from '../../stores/appStore';
import { t, formatTimeAgo } from '../../i18n/translations';
import { CATEGORY_LABELS, SEVERITY_LABELS } from '../../types';
import type { Incident } from '../../types';

export function LiveIncidents() {
    const { incidents, language, selectedCity, setSelectedIncident, timeRange } = useAppStore();

    const filtered = useMemo(() => {
        let list = [...incidents];
        if (selectedCity) {
            list = list.filter(i => i.city.toLowerCase().includes(selectedCity.toLowerCase()));
        }
        const now = new Date();
        const ms: Record<string, number> = { '1h': 36e5, '6h': 216e5, '24h': 864e5, '7d': 6048e5 };
        const cutoff = new Date(now.getTime() - (ms[timeRange] || 864e5));
        list = list.filter(i => i.publishedAt >= cutoff);
        const ord = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };
        list.sort((a, b) => (ord[a.severity] - ord[b.severity]) || (b.publishedAt.getTime() - a.publishedAt.getTime()));
        return list;
    }, [incidents, selectedCity, timeRange]);

    return (
        <div className="panel-card">
            <div className="panel-card-header">
                <span>📡 {t('liveIncidents', language)}</span>
                <span className="text-[10px] font-mono" style={{ color: 'var(--color-accent-saffron)' }}>{filtered.length}</span>
            </div>
            <div className="max-h-[300px] overflow-y-auto">
                {filtered.length === 0 ? (
                    <div className="p-4 text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        {t('noIncidents', language)}
                    </div>
                ) : (
                    filtered.map(incident => (
                        <IncidentItem key={incident.id} incident={incident} language={language} onClick={() => setSelectedIncident(incident)} />
                    ))
                )}
            </div>
        </div>
    );
}

function IncidentItem({ incident, language, onClick }: { incident: Incident; language: 'en' | 'hi'; onClick: () => void }) {
    const cat = CATEGORY_LABELS[incident.category];
    const headline = language === 'hi' && incident.headlineHindi ? incident.headlineHindi : incident.headline;

    return (
        <div className="incident-item" onClick={onClick}>
            <div className="flex-shrink-0 mt-0.5 text-base">{cat?.icon || '📌'}</div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                    <span className={`severity-badge severity-${incident.severity}`}>
                        {SEVERITY_LABELS[language][incident.severity]}
                    </span>
                    <span className={`tier-badge tier-${incident.sourceTier}`}>T{incident.sourceTier}</span>
                </div>
                <p className="text-xs font-medium leading-snug truncate" style={{
                    color: 'var(--color-text-primary)',
                    fontFamily: language === 'hi' && incident.headlineHindi ? 'var(--font-family-hindi)' : 'inherit',
                }}>
                    {headline.length > 80 ? headline.slice(0, 80) + '…' : headline}
                </p>
                <div className="flex items-center gap-2 mt-1 text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                    <span>📍 {incident.areaName || incident.wardName || ''}, {incident.city}</span>
                    <span>·</span>
                    <span>{formatTimeAgo(incident.publishedAt, language)}</span>
                </div>
            </div>
        </div>
    );
}
