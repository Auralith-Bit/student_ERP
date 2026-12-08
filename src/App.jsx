import React from 'react';
import { useSyncExternalStore } from 'react';
import { subscribe, getState } from './lib/router.js';
import { LABELS } from './config/navigation.js';
import { ROUTES } from './pages/index.jsx';
import { Empty } from './components/ui/index.js';
import AppLayout from './components/layout/AppLayout.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Topbar from './components/layout/Topbar.jsx';

export default function App(){
  const { id: view, v } = useSyncExternalStore(subscribe, getState, getState);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    setSidebarOpen(false);
  }, [view]);

  const Page = ROUTES[view];
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <AppLayout
      sidebarOpen={sidebarOpen}
      onCloseSidebar={closeSidebar}
      sidebar={<Sidebar view={view} open={sidebarOpen} onClose={closeSidebar} />}
      topbar={<Topbar view={view} onOpenSidebar={() => setSidebarOpen(true)} />}
    >
      {Page ? (
        <Page key={`${view}-${v}`} />
      ) : (
        <Empty glyph="🚧" title={LABELS[view] || 'Module'} text="This module view is being finalised." />
      )}
    </AppLayout>
  );
}
