'use client';

import { useState } from 'react';
import type { Reservation } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { es } from 'date-fns/locale';
import { isSameDay, format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

interface ReservationsProps {
  reservations: Reservation[];
}

export default function Reservations({ reservations }: ReservationsProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { toast } = useToast();

  const occupiedDates = reservations.map((r) => r.date);

  const handleDayClick = (day: Date) => {
    const isOccupied = occupiedDates.some((occupiedDate) =>
      isSameDay(day, occupiedDate)
    );

    if (isOccupied) {
      toast({
        variant: 'destructive',
        title: 'Fecha no disponible',
        description: `El Salón Social no está disponible el ${format(day, 'd \'de\' MMMM', { locale: es })}.`,
      });
    } else {
      setDate(day);
       toast({
        title: 'Fecha seleccionada',
        description: `Ha seleccionado el ${format(day, 'd \'de\' MMMM', { locale: es })}.`,
      });
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Reservas de Zonas Comunes</CardTitle>
        <CardDescription>
          Disponibilidad del Salón Social.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-center items-center gap-4">
        <div className="text-center">
            <p className="text-sm text-muted-foreground">Fecha seleccionada:</p>
            <p className="text-lg font-semibold text-primary">{date ? format(date, "d 'de' MMMM, yyyy", { locale: es }) : 'Ninguna'}</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full transition-all hover:bg-secondary active:scale-95">
                <CalendarIcon className="mr-2 h-4 w-4" />
                Ver Calendario Completo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-fit p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle>Calendario del Salón Social</DialogTitle>
              <DialogDescription>
                Seleccione una fecha para su reserva. Los días en rojo no están disponibles.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center pt-4">
                 <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    onDayClick={handleDayClick}
                    className="p-0"
                    locale={es}
                    disabled={(day) => occupiedDates.some(occupied => isSameDay(day, occupied))}
                    modifiers={{
                        occupied: occupiedDates,
                    }}
                    modifiersStyles={{
                        occupied: { 
                            color: 'var(--destructive-foreground)',
                            backgroundColor: 'var(--destructive)' 
                        },
                        disabled: {
                            color: 'var(--destructive-foreground)',
                            backgroundColor: 'var(--destructive)',
                            opacity: 0.6,
                        }
                    }}
                />
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
