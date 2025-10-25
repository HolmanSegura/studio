import type { Report } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { FileText } from 'lucide-react';

interface MyReportsProps {
  reports: Report[];
}

const getStatusClass = (status: Report['status']) => {
  switch (status) {
    case 'Terminado':
      return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800';
    case 'Asignado':
      return 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800';
    case 'En proceso':
      return 'bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800';
    case 'Registrado':
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600';
  }
};

export default function MyReports({ reports }: MyReportsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mis Reportes (PQRS)</CardTitle>
        <CardDescription>
          Seguimiento de sus peticiones, quejas, reclamos y sugerencias.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {reports.length > 0 ? (
          <ul className="space-y-4">
            {reports.map((report) => (
              <li key={report.id} className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                   <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground">{report.type}</p>
                    <Badge className={cn(getStatusClass(report.status))}>
                      {report.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {report.description}
                  </p>
                  <p className="text-xs text-muted-foreground/80 pt-1">
                    {report.createdAt}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No ha enviado ningún reporte aún.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
