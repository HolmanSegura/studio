import Link from 'next/link';
import { Plus, Siren } from 'lucide-react';
import {
  getUser,
  getInvoices,
  getReports,
  getReservations,
} from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import AccountStatus from '@/components/dashboard/account-status';
import MyReports from '@/components/dashboard/my-reports';
import Reservations from '@/components/dashboard/reservations';
import { Button } from '@/components/ui/button';
import AnnouncementBanner from '@/components/dashboard/announcement-banner';

export default async function DashboardPage() {
  const user = await getUser();
  const allInvoices = await getInvoices();
  const reports = await getReports();
  const reservations = await getReservations();

  const pendingInvoices = allInvoices.filter(
    (invoice) => invoice.status === 'Pendiente' || invoice.status === 'Vencido'
  );
  const paidInvoices = allInvoices.filter(
    (invoice) => invoice.status === 'Pagado'
  );

  return (
    <>
      <AnnouncementBanner />
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="mb-6 text-3xl font-bold text-foreground font-headline">
          Bienvenido, {user.name}
        </h1>

        {user.hasDebt && (
          <Alert className="mb-6 bg-yellow-100 border-yellow-300 text-yellow-900 dark:bg-yellow-900/30 dark:border-yellow-700/50 dark:text-yellow-300">
            <Siren className="h-4 w-4 !text-yellow-900 dark:!text-yellow-300" />
            <AlertTitle>Atención</AlertTitle>
            <AlertDescription>
              Recuerde que tiene facturas pendientes de pago.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <AccountStatus
              balance={user.balance}
              pendingInvoices={pendingInvoices}
              paidInvoices={paidInvoices}
            />
          </div>
          <div className="lg:col-span-1">
            <Reservations reservations={reservations} />
          </div>
          <div className="lg:col-span-3">
            <MyReports reports={reports} />
          </div>
        </div>

        <Link href="/report/new" passHref>
          <Button
            className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-100"
            aria-label="Crear Reporte/Solicitud"
            size="icon"
          >
            <Plus className="h-8 w-8" />
          </Button>
        </Link>
      </div>
    </>
  );
}
