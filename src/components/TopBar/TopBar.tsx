import { Layers, PanelRightOpen, PanelRightClose } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { CitySelector } from './CitySelector';
import { TimeRangeSelector } from './TimeRangeSelector';
import { LanguageToggle } from './LanguageToggle';
import { t } from '../../i18n/translations';
import { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';

export function TopBar() {
    const { language, isPanelOpen, togglePanel, layerVisibility, toggleLayer } = useAppStore();
    const [layersOpen, setLayersOpen] = useState(false);
    const layerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (layerRef.current && !layerRef.current.contains(e.target as Node)) setLayersOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const layerItems: { id: keyof typeof layerVisibility; icon: string; label: string }[] = [
        { id: 'crimeHotspots', icon: '🔴', label: t('crimeHotspots', language) },
        { id: 'recentIncidents', icon: '📍', label: t('recentIncidents', language) },
        { id: 'policeStations', icon: '👮', label: t('policeStations', language) },
        { id: 'hospitals', icon: '🏥', label: t('hospitals', language) },
        { id: 'fireStations', icon: '🚒', label: t('fireStations', language) },
        { id: 'protests', icon: '📢', label: t('protests', language) },
        { id: 'weatherAlerts', icon: '🌤️', label: t('weatherAlerts', language) },
        { id: 'fireDetections', icon: '🔥', label: t('fireDetections', language) },
        { id: 'earthquakes', icon: '🌍', label: t('earthquakes', language) },
        { id: 'internetShutdowns', icon: '🚫', label: t('internetShutdowns', language) },
    ];

    return (
        <header className="glass-dark flex items-center justify-between px-4 py-2 z-50 relative" style={{ minHeight: 52 }}>
            {/* Left: Branding */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                        style={{ background: 'linear-gradient(135deg, #f97316, #dc2626)' }}>
                        <span style={{ fontFamily: 'var(--font-family-hindi)', fontSize: '14px' }}>नद</span>
                    </div>
                    <div className="hidden sm:block">
                        <h1 className="text-sm font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
                            {t('appName', language)}
                        </h1>
                        <p className="text-[10px] leading-none" style={{ color: 'var(--color-text-muted)' }}>
                            {t('tagline', language)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Center: Controls */}
            <div className="flex items-center gap-2">
                <CitySelector />
                <TimeRangeSelector />

                {/* Layers dropdown */}
                <div ref={layerRef} className="relative">
                    <button
                        onClick={() => setLayersOpen(!layersOpen)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all hover:border-[var(--color-accent-saffron)]"
                        style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-surface)', color: 'var(--color-text-secondary)' }}
                    >
                        <Layers size={14} />
                        <span className="hidden md:inline">{t('layers', language)}</span>
                    </button>
                    {layersOpen && (
                        <div className="absolute top-full right-0 mt-2 w-64 rounded-xl overflow-hidden z-50 glass animate-fade-in" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                            <div className="p-2">
                                {layerItems.map(item => (
                                    <button
                                        key={item.id}
                                        onClick={() => toggleLayer(item.id)}
                                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors hover:bg-[var(--color-bg-surface-2)]"
                                    >
                                        <span className="text-base">{item.icon}</span>
                                        <span className="flex-1 text-left" style={{ color: layerVisibility[item.id] ? 'var(--color-text-primary)' : 'var(--color-text-muted)' }}>
                                            {item.label}
                                        </span>
                                        <div className={clsx('w-8 h-4 rounded-full transition-all relative', layerVisibility[item.id] ? 'bg-[var(--color-accent-saffron)]' : 'bg-[var(--color-bg-surface-3)]')}>
                                            <div className={clsx('w-3 h-3 rounded-full bg-white absolute top-0.5 transition-all', layerVisibility[item.id] ? 'left-4' : 'left-0.5')} />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
                <LanguageToggle />
                <button onClick={togglePanel}
                    className="p-1.5 rounded-lg border transition-all hover:border-[var(--color-accent-saffron)]"
                    style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-surface)', color: 'var(--color-text-secondary)' }}
                    title={isPanelOpen ? 'Hide Panel' : 'Show Panel'}
                >
                    {isPanelOpen ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
                </button>
            </div>
        </header>
    );
}
