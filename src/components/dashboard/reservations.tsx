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
import { useToast } from '@/hooks/use-toast';
import { es } from 'date-fns/locale';
import { isSameDay } from 'date-fns';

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
        description:
          'El Salón Social no se encuentra disponible en la fecha seleccionada.',
      });
    } else {
      setDate(day);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Reservas de Zonas Comunes</CardTitle>
        <CardDescription>
          Calendario del Salón Social. Los días en rojo no están disponibles.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex justify-center items-center">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          onDayClick={handleDayClick}
          className="p-0"
          locale={es}
          disabled={occupiedDates}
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
      </CardContent>
    </Card>
  );
}
