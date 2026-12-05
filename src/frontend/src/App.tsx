import type { CSSProperties } from 'react';

import { Dashboard } from '@/components/dashboard';
import {
  DashboardSidebar,
  MobileHeader,
  MobileNavigation,
} from '@/components/dashboard-navigation';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function App() {
  return (
    <SidebarProvider style={{ '--sidebar-width': '13rem' } as CSSProperties}>
      <DashboardSidebar />
      <SidebarInset className='min-w-0'>
        <MobileHeader />
        <Dashboard />
        <MobileNavigation />
      </SidebarInset>
    </SidebarProvider>
  );
}
