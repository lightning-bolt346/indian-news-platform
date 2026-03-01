import { useAppStore } from '../../stores/appStore';
import { CSIDisplay } from './CSIDisplay';
import { AIBrief } from './AIBrief';
import { LiveIncidents } from './LiveIncidents';
import { ActiveAlerts } from './ActiveAlerts';
import { SignalAnomalies } from './SignalAnomalies';

export function IntelligencePanel() {
    const { isPanelOpen } = useAppStore();

    if (!isPanelOpen) return null;

    return (
        <aside
            className="w-[380px] flex-shrink-0 h-full overflow-y-auto animate-slide-in-right"
            style={{
                background: 'var(--color-bg-primary)',
                borderLeft: '1px solid var(--color-border)',
            }}
        >
            <div className="p-3 space-y-3">
                <CSIDisplay />
                <AIBrief />
                <LiveIncidents />
                <ActiveAlerts />
                <SignalAnomalies />
            </div>
        </aside>
    );
}
