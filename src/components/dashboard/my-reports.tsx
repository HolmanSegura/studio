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
import { Clock, User, CheckCircle, FileText } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface MyReportsProps {
  reports: Report[];
}

const statusConfig: {
  [key in Report['status']]: { icon: React.ElementType; color: string; label: string };
} = {
  Registrado: { icon: Clock, color: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600', label: 'Registrado' },
  Asignado: { icon: User, color: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800', label: 'Asignado' },
  'En proceso': { icon: User, color: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800', label: 'En Proceso' },
  Terminado: { icon: CheckCircle, color: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800', label: 'Terminado' },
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
          <TooltipProvider>
            <ul className="space-y-4">
              {reports.map((report) => {
                  const { icon: Icon, color, label } = statusConfig[report.status];
                  return (
                    <li key={report.id} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-foreground">{report.type}</p>
                          <Tooltip>
                            <TooltipTrigger asChild>
                               <Badge className={cn('transition-all', color)}>
                                <Icon className="h-4 w-4" />
                              </Badge>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{label}</p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {report.description}
                        </p>
                        <p className="text-xs text-muted-foreground/80 pt-1">
                          {report.createdAt}
                        </p>
                      </div>
                    </li>
                  )
              })}
            </ul>
          </TooltipProvider>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No ha enviado ningún reporte aún.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
