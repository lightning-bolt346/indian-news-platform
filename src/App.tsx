import { useEffect } from 'react';
import { useAppStore } from './stores/appStore';
import { TopBar } from './components/TopBar/TopBar';
import { CityMap } from './components/Map/CityMap';
import { IntelligencePanel } from './components/Panel/IntelligencePanel';
import { IncidentSidebar } from './components/Sidebar/IncidentSidebar';
import { BottomBar } from './components/BottomBar/BottomBar';

function App() {
  const fetchIncidents = useAppStore(state => state.fetchIncidents);

  useEffect(() => {
    fetchIncidents();
  }, [fetchIncidents]);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden" style={{ background: 'var(--color-bg-primary)' }}>
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 relative overflow-hidden">
          <CityMap />
        </main>
        <IntelligencePanel />
      </div>
      <BottomBar />
      <IncidentSidebar />
    </div>
  );
}

export default App;
