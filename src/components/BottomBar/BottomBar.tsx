import { useAppStore } from '../../stores/appStore';
import { t } from '../../i18n/translations';

export function BottomBar() {
    const { dataSources, language } = useAppStore();

    return (
        <footer className="glass-dark flex items-center justify-between px-4 py-1.5 z-50" style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="flex items-center gap-1 text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                <span className="font-semibold mr-1">{t('dataFreshness', language)}:</span>
                {dataSources.map(source => (
                    <div key={source.id} className="flex items-center gap-1 px-2 py-0.5 rounded" style={{ background: 'var(--color-bg-surface)' }}>
                        <span>{source.icon}</span>
                        <span>{source.name}</span>
                        <div className="w-1.5 h-1.5 rounded-full" style={{
                            background: source.status === 'live' ? '#22c55e' : source.status === 'stale' ? '#eab308' : '#dc2626',
                        }} />
                    </div>
                ))}
            </div>
            <div className="text-[10px] font-mono" style={{ color: 'var(--color-text-muted)' }}>
                NagarDrishti v0.1.0 · Demo Mode
            </div>
        </footer>
    );
}
