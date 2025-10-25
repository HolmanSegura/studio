'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { User } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload } from 'lucide-react';

const formSchema = z.object({
  unitNumber: z.string(),
  reportType: z.string({
    required_error: 'Por favor seleccione un tipo de solicitud.',
  }),
  description: z
    .string()
    .min(10, {
      message: 'La descripción debe tener al menos 10 caracteres.',
    })
    .max(500, {
      message: 'La descripción no puede exceder los 500 caracteres.',
    }),
});

interface ReportFormProps {
  user: User;
  reportTypes: string[];
}

export default function ReportForm({ user, reportTypes }: ReportFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      unitNumber: user.unitNumber,
      description: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate a random network error
        if (Math.random() > 0.9) {
          reject(new Error('Network error'));
        } else {
          resolve(true);
        }
      }, 1500);
    });

    setIsSubmitting(false);

    if (form.formState.errors.root) {
      toast({
        variant: 'destructive',
        title: 'Error al enviar el reporte',
        description: 'Revisa tu conexión e inténtalo de nuevo.',
      });
      return;
    }
    
    toast({
      title: 'Reporte Enviado',
      description:
        'Su reporte de avería ha sido registrado exitosamente. Estado: Registrado.',
    });

    router.push('/');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="unitNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Número de unidad</FormLabel>
              <FormControl>
                <Input {...field} disabled />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reportType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tipo de Solicitud</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione el tipo de reporte" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {reportTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descripción del Reporte</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Permite a los usuarios reportar deterioro o daños en espacios comunes..."
                  className="resize-none"
                  rows={5}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormItem>
          <FormLabel>Fotografía (Opcional)</FormLabel>
          <FormControl>
            <Button type="button" variant="outline" className="w-full">
              <Upload className="mr-2 h-4 w-4" />
              Adjuntar una fotografía
            </Button>
          </FormControl>
        </FormItem>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          {isSubmitting ? 'Enviando...' : 'Enviar Reporte'}
        </Button>
      </form>
    </Form>
  );
}
