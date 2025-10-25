import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getReportTypesWithIcons, getUser } from '@/lib/data';
import { Button } from '@/components/ui/button';
import ReportForm from '@/components/report/report-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default async function NewReportPage() {
  const user = await getUser();
  const reportTypes = await getReportTypesWithIcons();

  return (
    <div className="container mx-auto max-w-2xl p-4 md:p-8">
      <div className="mb-6">
        <Button asChild variant="ghost" className="pl-0">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Dashboard
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Crear Reporte/Solicitud</CardTitle>
          <CardDescription>
            Use este formulario para reportar daños, averías o enviar
            sugerencias.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ReportForm user={user} reportTypes={reportTypes} />
        </CardContent>
      </Card>
    </div>
  );
}
