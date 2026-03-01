import { useMemo } from 'react';
import { useAppStore } from '../../stores/appStore';
import { CITIES } from '../../data/cities';
import { t } from '../../i18n/translations';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function CSIDisplay() {
    const { csiScores, language, selectedCity } = useAppStore();

    const displayScores = useMemo(() => {
        if (selectedCity) {
            const city = CITIES.find(c => c.id === selectedCity);
            if (city) return csiScores.filter(s => s.city === city.name);
        }
        return [...csiScores].sort((a, b) => b.score - a.score);
    }, [csiScores, selectedCity]);

    const getScoreColor = (score: number) => {
        if (score >= 70) return '#dc2626';
        if (score >= 50) return '#f97316';
        if (score >= 35) return '#eab308';
        return '#22c55e';
    };

    const getScoreLabel = (score: number) => {
        if (score >= 70) return t('critical', language);
        if (score >= 50) return t('high', language);
        if (score >= 35) return t('elevated', language);
        if (score >= 20) return t('moderate', language);
        return t('safe', language);
    };

    const TrendIcon = ({ trend }: { trend: string }) => {
        if (trend === 'rising') return <TrendingUp size={12} style={{ color: '#dc2626' }} />;
        if (trend === 'falling') return <TrendingDown size={12} style={{ color: '#22c55e' }} />;
        return <Minus size={12} style={{ color: '#64748b' }} />;
    };

    return (
        <div className="panel-card">
            <div className="panel-card-header">
                <span>🛡️ {t('citySafetyIndex', language)}</span>
            </div>
            <div className="p-3 space-y-2.5 max-h-[280px] overflow-y-auto">
                {displayScores.map(csi => {
                    const color = getScoreColor(csi.score);
                    const city = CITIES.find(c => c.name === csi.city);
                    const pct = Math.min(csi.score, 100);
                    return (
                        <div key={csi.city} className="group">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium">
                                        {language === 'hi' && city ? city.nameHindi : csi.city}
                                    </span>
                                    <TrendIcon trend={csi.trend} />
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded" style={{ color, background: `${color}20` }}>
                                        {getScoreLabel(csi.score)}
                                    </span>
                                    <span className="text-sm font-mono font-bold" style={{ color }}>{csi.score}</span>
                                    <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>/100</span>
                                </div>
                            </div>
                            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-bg-surface-2)' }}>
                                <div
                                    className="h-full rounded-full transition-all duration-1000 ease-out"
                                    style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }}
                                />
                            </div>
                            {/* Expanded components on hover/select */}
                            {selectedCity && (
                                <div className="mt-2 grid grid-cols-5 gap-1 text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                                    <div className="text-center">
                                        <div className="font-mono font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{csi.componentBaseline}</div>
                                        <div>Base</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="font-mono font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{csi.componentVelocity}</div>
                                        <div>Velocity</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="font-mono font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{csi.componentInfra}</div>
                                        <div>Infra</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="font-mono font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{csi.componentUnrest}</div>
                                        <div>Unrest</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="font-mono font-semibold" style={{ color: 'var(--color-text-secondary)' }}>{csi.componentWeather}</div>
                                        <div>Weather</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
