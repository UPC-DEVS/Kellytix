import { History, LayoutDashboard, Menu, Trophy } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';

const navigation = [
  { label: 'Dashboard', mobileLabel: 'Inicio', icon: LayoutDashboard, href: '#dashboard' },
  { label: 'Partidos', mobileLabel: 'Partidos', icon: Trophy },
  { label: 'Historial', mobileLabel: 'Historial', icon: History },
];

const brandSymbol = (
  <img src={`${import.meta.env.BASE_URL}favicon.png`} alt='' width={28} height={28} />
);

export function DashboardSidebar() {
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar className='motion-reduce:transition-none'>
      <SidebarHeader className='px-6 pt-7 pb-6'>
        <a
          href='#dashboard'
          onClick={() => setOpenMobile(false)}
          className='flex w-fit items-center gap-2 rounded-sm text-2xl font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-ring'
        >
          {brandSymbol}
          Kellytix
        </a>
      </SidebarHeader>
      <SidebarContent className='px-3.5'>
        <nav aria-label='Navegación principal'>
          <SidebarMenu className='gap-1.5'>
            {navigation.map(({ label, icon: Icon, href }) => (
              <SidebarMenuItem key={label}>
                {href ? (
                  <SidebarMenuButton
                    isActive
                    className='h-10 gap-2.5 px-3'
                    render={
                      <a href={href} aria-current='page' onClick={() => setOpenMobile(false)} />
                    }
                  >
                    <Icon aria-hidden='true' />
                    <span>{label}</span>
                  </SidebarMenuButton>
                ) : (
                  <SidebarMenuButton
                    disabled
                    className='h-10 gap-2.5 px-3 text-muted-foreground disabled:opacity-100'
                    aria-label={`${label}, próximamente`}
                  >
                    <Icon aria-hidden='true' />
                    <span>{label}</span>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </nav>
      </SidebarContent>
    </Sidebar>
  );
}

export function MobileHeader() {
  const { openMobile, toggleSidebar } = useSidebar();

  return (
    <header className='flex items-center justify-between px-4 pt-2 md:hidden'>
      <span className='flex items-center gap-2 text-xl font-bold tracking-tight text-foreground'>
        {brandSymbol}
        Kellytix
      </span>
      <Button
        type='button'
        variant='ghost'
        size='icon'
        className='size-11'
        aria-label='Abrir menú'
        aria-haspopup='dialog'
        aria-expanded={openMobile}
        onClick={toggleSidebar}
      >
        <Menu aria-hidden='true' className='size-5' />
      </Button>
    </header>
  );
}

export function MobileNavigation() {
  return (
    <nav
      aria-label='Navegación inferior'
      className='fixed inset-x-0 bottom-0 z-20 border-t bg-card px-2 pb-[env(safe-area-inset-bottom)] md:hidden'
    >
      <ul className='grid grid-cols-3'>
        {navigation.map(({ mobileLabel, icon: Icon, href }) => (
          <li key={mobileLabel}>
            {href ? (
              <a
                href={href}
                aria-current='page'
                className={buttonVariants({
                  variant: 'ghost',
                  className:
                    'h-14 w-full flex-col gap-0.5 text-xs font-semibold text-primary hover:bg-sidebar-accent hover:text-primary',
                })}
              >
                <Icon aria-hidden='true' />
                {mobileLabel}
              </a>
            ) : (
              <Button
                variant='ghost'
                className='h-14 w-full flex-col gap-0.5 text-xs text-muted-foreground disabled:opacity-100'
                disabled
                aria-label={`${mobileLabel}, próximamente`}
              >
                <Icon aria-hidden='true' />
                {mobileLabel}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
