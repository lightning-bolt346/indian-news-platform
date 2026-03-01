import { useAppStore } from '../../stores/appStore';
import { t, formatTimeAgo } from '../../i18n/translations';

export function ActiveAlerts() {
    const { alerts, language, selectedCity } = useAppStore();

    const filtered = selectedCity
        ? alerts.filter(a => a.isActive && (!a.city || a.city.toLowerCase().includes(selectedCity)))
        : alerts.filter(a => a.isActive);

    return (
        <div className="panel-card">
            <div className="panel-card-header">
                <span>🚨 {t('activeAlerts', language)}</span>
                <span className="text-[10px] font-mono" style={{ color: '#dc2626' }}>{filtered.length}</span>
            </div>
            <div className="max-h-[200px] overflow-y-auto">
                {filtered.length === 0 ? (
                    <div className="p-4 text-center text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        {t('noAlerts', language)}
                    </div>
                ) : (
                    filtered.map(alert => (
                        <div key={alert.id} className="flex items-start gap-3 px-4 py-2.5 border-b transition-colors hover:bg-[var(--color-bg-surface-2)]" style={{ borderColor: 'var(--color-border)' }}>
                            <span className="text-lg flex-shrink-0">{alert.icon}</span>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                    <span className={`severity-badge severity-${alert.severity}`}>
                                        {alert.severity.toUpperCase()}
                                    </span>
                                </div>
                                <p className="text-xs font-medium leading-snug" style={{
                                    color: 'var(--color-text-primary)',
                                    fontFamily: language === 'hi' && alert.titleHindi ? 'var(--font-family-hindi)' : 'inherit',
                                }}>
                                    {language === 'hi' && alert.titleHindi ? alert.titleHindi : alert.title}
                                </p>
                                <p className="text-[10px] mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                                    {formatTimeAgo(alert.startedAt, language)}
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
