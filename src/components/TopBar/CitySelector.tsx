import { useMemo, useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, X } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { EXPANDED_CITIES } from '../../data/expandedCities';
import { t } from '../../i18n/translations';
import clsx from 'clsx';

export function CitySelector() {
    const { selectedCity, setSelectedCity, language, csiScores } = useAppStore();
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const filtered = useMemo(() => {
        if (!search) return EXPANDED_CITIES;
        const s = search.toLowerCase();
        return EXPANDED_CITIES.filter(c => c.name.toLowerCase().includes(s) || (c.nameHindi && c.nameHindi.includes(s)));
    }, [search]);

    const selectedCityConfig = EXPANDED_CITIES.find(c => c.id === selectedCity);

    const getCSIColor = (score: number) => {
        if (score >= 70) return '#dc2626';
        if (score >= 50) return '#f97316';
        if (score >= 35) return '#eab308';
        if (score === 0) return '#6b7280'; // gray for no data
        return '#22c55e';
    };

    return (
        <div ref={ref} className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all hover:border-[var(--color-accent-saffron)]"
                style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-surface)' }}
            >
                <span className="text-sm font-medium">
                    {selectedCityConfig
                        ? (language === 'hi' ? selectedCityConfig.nameHindi : selectedCityConfig.name)
                        : t('allCities', language)}
                </span>
                <ChevronDown size={14} className={clsx('transition-transform', isOpen && 'rotate-180')} />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 rounded-xl overflow-hidden z-50 glass animate-fade-in" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                    <div className="p-2 border-b" style={{ borderColor: 'var(--color-border)' }}>
                        <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg" style={{ background: 'var(--color-bg-surface-2)' }}>
                            <Search size={14} style={{ color: 'var(--color-text-muted)' }} />
                            <input
                                type="text"
                                placeholder={language === 'hi' ? 'शहर खोजें...' : 'Search cities...'}
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="flex-1 bg-transparent text-sm outline-none"
                                style={{ color: 'var(--color-text-primary)' }}
                                autoFocus
                            />
                            {search && <X size={14} className="cursor-pointer" style={{ color: 'var(--color-text-muted)' }} onClick={() => setSearch('')} />}
                        </div>
                    </div>
                    <div className="max-h-80 overflow-y-auto custom-scrollbar">
                        <button
                            onClick={() => { setSelectedCity(null); setIsOpen(false); }}
                            className={clsx('w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[var(--color-bg-surface-2)]', !selectedCity && 'bg-[var(--color-bg-surface-2)]')}
                        >
                            <span className="text-base">🇮🇳</span>
                            <span className="font-medium">{t('allCities', language)}</span>
                        </button>
                        {filtered.map(city => {
                            const csi = csiScores.find(s => s.city === city.name);
                            const score = csi?.score ?? 0;
                            return (
                                <button
                                    key={city.id}
                                    onClick={() => { setSelectedCity(city.id); setIsOpen(false); setSearch(''); }}
                                    className={clsx('w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[var(--color-bg-surface-2)]', selectedCity === city.id && 'bg-[var(--color-bg-surface-2)]')}
                                >
                                    <div className="flex-1">
                                        <span className="font-medium">{language === 'hi' ? city.nameHindi : city.name}</span>
                                        <span className="ml-2 text-xs" style={{ color: 'var(--color-text-muted)' }}>{city.state}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-xs font-mono font-semibold" style={{ color: getCSIColor(score) }}>{score > 0 ? score : '-'}</span>
                                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: getCSIColor(score) }} />
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
