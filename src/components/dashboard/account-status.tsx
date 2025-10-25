'use client';
import type { Invoice } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AccountStatusProps {
  balance: number;
  pendingInvoices: Invoice[];
  paidInvoices: Invoice[];
}

const getStatusClass = (status: Invoice['status']) => {
  switch (status) {
    case 'Pagado':
      return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800';
    case 'Pendiente':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800';
    case 'Vencido':
      return 'bg-red-100 text-red-800 border-red-200 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getBalanceStatus = (balance: number) => {
    if (balance <= 0) {
        return { text: "Al día", color: "text-green-600 dark:text-green-400" };
    }
    const hasOverdue = true; // In a real app, this would be calculated
    if (hasOverdue) {
        return { text: "Con deudas", color: "text-red-600 dark:text-red-400" };
    }
    return { text: "Próximo a vencer", color: "text-yellow-600 dark:text-yellow-400" };
}

const InvoiceList = ({ invoices }: { invoices: Invoice[] }) => (
  <div className="space-y-4">
    {invoices.length > 0 ? (
      invoices.map((invoice) => (
        <div key={invoice.id} className="flex items-center justify-between">
          <div>
            <p className="font-medium text-foreground">{invoice.concept}</p>
            <p className="text-sm text-muted-foreground">
              Vence: {format(parseISO(invoice.dueDate), "d 'de' MMMM, yyyy", { locale: es })}
            </p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-foreground">
              ${invoice.amount.toFixed(2)}
            </p>
            <Badge className={cn('mt-1 transition-colors', getStatusClass(invoice.status))}>
              {invoice.status}
            </Badge>
          </div>
        </div>
      ))
    ) : (
      <p className="text-center text-muted-foreground py-4">
        No hay facturas en esta categoría.
      </p>
    )}
  </div>
);

export default function AccountStatus({
  balance,
  pendingInvoices,
  paidInvoices,
}: AccountStatusProps) {
  const { toast } = useToast();
  const balanceStatus = getBalanceStatus(balance);
  
  const handleExport = () => {
    toast({
      title: 'Exportación iniciada',
      description: 'Se están generando los archivos PDF y CSV.',
    });
    // Simulate file download
    setTimeout(() => {
        // In a real app, you would trigger a download here.
    }, 1000);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Estado de Cuenta</CardTitle>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-2xl font-bold text-foreground">
            ${balance.toFixed(2)}
          </span>
          <span className={cn("font-semibold", balanceStatus.color)}>
             {balanceStatus.text}
          </span>
        </div>
        <CardDescription>Balance pendiente por gastos comunes.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="pending">
          <div className="flex justify-between items-center">
            <TabsList className="grid grid-cols-2 w-auto">
              <TabsTrigger value="pending">Facturas Pendientes</TabsTrigger>
              <TabsTrigger value="history">Historial de Pagos</TabsTrigger>
            </TabsList>
             <Button variant="outline" size="sm" onClick={handleExport} className="transition-all hover:bg-secondary active:scale-95">
                <Download className="mr-2 h-4 w-4" />
                Exportar Historial
            </Button>
          </div>
          <TabsContent value="pending" className="mt-4">
            <InvoiceList invoices={pendingInvoices} />
          </TabsContent>
          <TabsContent value="history" className="mt-4">
            <InvoiceList invoices={paidInvoices} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
