import { useAppStore } from '../../stores/appStore';
import { t, formatTimeAgo } from '../../i18n/translations';
import { AlertTriangle } from 'lucide-react';

export function SignalAnomalies() {
    const { anomalies, language, selectedCity } = useAppStore();

    const filtered = selectedCity
        ? anomalies.filter(a => a.city.toLowerCase().includes(selectedCity))
        : anomalies;

    return (
        <div className="panel-card">
            <div className="panel-card-header">
                <span>📊 {t('signalAnomalies', language)}</span>
            </div>
            <div className="max-h-[180px] overflow-y-auto">
                {filtered.length === 0 ? (
                    <div className="p-4 text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        {t('noAnomalies', language)}
                    </div>
                ) : (
                    filtered.map(anomaly => {
                        const color = anomaly.zScore >= 3 ? '#dc2626' : anomaly.zScore >= 2 ? '#f97316' : '#eab308';
                        return (
                            <div key={anomaly.id} className="flex items-start gap-3 px-4 py-2.5 border-b" style={{ borderColor: 'var(--color-border)' }}>
                                <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" style={{ color }} />
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-xs font-semibold" style={{ color }}>{anomaly.city}</span>
                                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded" style={{ background: `${color}20`, color }}>
                                            z={anomaly.zScore.toFixed(1)}
                                        </span>
                                    </div>
                                    <p className="text-[11px] leading-snug" style={{
                                        color: 'var(--color-text-secondary)',
                                        fontFamily: language === 'hi' && anomaly.descriptionHindi ? 'var(--font-family-hindi)' : 'inherit',
                                    }}>
                                        {language === 'hi' && anomaly.descriptionHindi ? anomaly.descriptionHindi : anomaly.description}
                                    </p>
                                    <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                                        {formatTimeAgo(anomaly.detectedAt, language)}
                                    </span>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
