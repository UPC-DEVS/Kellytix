import { ChartNoAxesColumnIncreasing, ListFilter, Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const metrics = ['Bankroll', 'Yield', 'Winrate', 'Predicciones'];
const opportunityColumns = ['Partido', 'Mercado', 'Cuota', 'EV', 'Sugerencia'];

function OpportunitiesEmpty() {
  return (
    <Empty className='py-6 md:py-8'>
      <EmptyHeader>
        <EmptyMedia variant='icon' className='mb-0'>
          <ListFilter aria-hidden='true' />
        </EmptyMedia>
        <EmptyTitle>Aún no hay oportunidades de valor</EmptyTitle>
      </EmptyHeader>
    </Empty>
  );
}

export function Dashboard() {
  return (
    <section
      id='dashboard'
      className='mx-auto w-full max-w-[90rem] px-4 pt-2 pb-[calc(5rem+env(safe-area-inset-bottom))] md:p-6 xl:p-8'
    >
      <header className='mb-5 md:mb-7'>
        <h1 className='text-2xl font-bold tracking-tight md:text-3xl'>
          <span className='md:hidden'>Tu resumen</span>
          <span className='hidden md:inline'>Resumen de rendimiento</span>
        </h1>
        <p className='mt-1.5 hidden text-sm text-muted-foreground md:block'>
          Analiza oportunidades a partir de datos históricos.
        </p>
      </header>

      <dl
        aria-label='Indicadores de rendimiento'
        className='mb-3 grid grid-cols-2 rounded-xl border bg-card md:mb-5 md:grid-cols-4 md:gap-3 md:rounded-none md:border-0 md:bg-transparent'
      >
        {metrics.map((metric, index) => (
          <Card
            key={metric}
            className={
              index < 2
                ? 'gap-0 rounded-none bg-transparent px-3.5 py-3 ring-0 first:border-r md:rounded-xl md:border md:bg-card lg:px-5 lg:py-4'
                : 'hidden gap-0 px-3.5 py-3 ring-0 md:flex md:border lg:px-5 lg:py-4'
            }
          >
            <dt className='text-xs font-medium text-muted-foreground'>{metric}</dt>
            <dd className='mt-1 text-2xl leading-none font-semibold text-muted-foreground'>
              <span aria-hidden='true'>—</span>
              <span className='sr-only'>Sin datos</span>
            </dd>
          </Card>
        ))}
      </dl>

      <div className='mb-5 grid gap-3 md:mb-7 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-4'>
        <Card className='gap-2 border py-4 ring-0 md:min-h-60 md:gap-3'>
          <CardHeader className='px-3.5 lg:px-5'>
            <h2 className='text-sm font-semibold md:text-base'>Rentabilidad</h2>
          </CardHeader>
          <CardContent className='flex flex-1 px-3.5 lg:px-5'>
            <Empty className='min-h-24 border border-border bg-background/60 px-3 py-3 md:min-h-36'>
              <EmptyHeader>
                <EmptyMedia variant='icon' className='mb-0 bg-sidebar-accent text-primary'>
                  <ChartNoAxesColumnIncreasing aria-hidden='true' />
                </EmptyMedia>
                <EmptyTitle>Aún no hay datos de rentabilidad</EmptyTitle>
              </EmptyHeader>
            </Empty>
          </CardContent>
        </Card>
        <Card className='gap-3 rounded-none bg-transparent py-0 ring-0 md:gap-5 md:rounded-xl md:border md:bg-card md:py-4'>
          <CardHeader className='hidden gap-1.5 px-3.5 md:grid lg:px-5'>
            <h2 className='text-base font-semibold'>Analiza un partido</h2>
            <p className='text-sm text-muted-foreground'>
              Compara la probabilidad estimada, la cuota y el valor esperado.
            </p>
          </CardHeader>
          <CardContent className='px-0 md:px-3.5 lg:px-5'>
            <Button
              className='h-11 w-full justify-start px-3.5 disabled:bg-sidebar-accent disabled:text-sidebar-accent-foreground disabled:opacity-100'
              disabled
              aria-describedby='analysis-status'
            >
              <Plus aria-hidden='true' />
              Analizar partido
            </Button>
            <p id='analysis-status' className='mt-2 text-xs text-muted-foreground'>
              Disponible próximamente.
            </p>
          </CardContent>
        </Card>
      </div>

      <section aria-labelledby='opportunities-heading'>
        <h2 id='opportunities-heading' className='mb-3 text-lg font-semibold tracking-tight'>
          Oportunidades de valor
        </h2>
        <Card className='border py-0 ring-0'>
          <div className='md:hidden'>
            <OpportunitiesEmpty />
          </div>
          <div className='hidden md:block'>
            <Table aria-labelledby='opportunities-heading' className='table-fixed'>
              <TableHeader>
                <TableRow className='hover:bg-transparent'>
                  {opportunityColumns.map(column => (
                    <TableHead
                      key={column}
                      scope='col'
                      className='px-3.5 text-xs font-medium text-muted-foreground first:w-[30%] lg:px-5'
                    >
                      {column}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className='hover:bg-transparent'>
                  <TableCell colSpan={opportunityColumns.length} className='p-0 whitespace-normal'>
                    <OpportunitiesEmpty />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </Card>
      </section>

      <footer className='mt-5 text-xs text-muted-foreground md:mt-7'>
        Kellytix ofrece análisis informativo y no ejecuta apuestas.
      </footer>
    </section>
  );
}
