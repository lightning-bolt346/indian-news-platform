import { useAppStore } from '../../stores/appStore';
import type { TimeRange } from '../../types';
import clsx from 'clsx';

const ranges: TimeRange[] = ['1h', '6h', '24h', '7d'];

export function TimeRangeSelector() {
    const { timeRange, setTimeRange } = useAppStore();
    return (
        <div className="flex items-center rounded-lg overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
            {ranges.map(r => (
                <button
                    key={r}
                    onClick={() => setTimeRange(r)}
                    className={clsx(
                        'px-3 py-1.5 text-xs font-semibold transition-all',
                        timeRange === r
                            ? 'text-white'
                            : 'hover:bg-[var(--color-bg-surface-2)]'
                    )}
                    style={{
                        background: timeRange === r ? 'var(--color-accent-saffron)' : 'var(--color-bg-surface)',
                        color: timeRange === r ? 'white' : 'var(--color-text-secondary)',
                    }}
                >
                    {r}
                </button>
            ))}
        </div>
    );
}
