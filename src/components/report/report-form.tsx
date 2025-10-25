'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { User, ReportTypeWithIcon } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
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
import { Loader2, Upload, Trash2, CheckCircle } from 'lucide-react';
import { getIcon } from '@/lib/icon-helper';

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
  photo: z.any().optional(),
});

interface ReportFormProps {
  user: User;
  reportTypes: ReportTypeWithIcon[];
}

export default function ReportForm({ user, reportTypes }: ReportFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useState<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      unitNumber: user.unitNumber,
      description: '',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if(file.size > 2 * 1024 * 1024){ // 2MB limit
        toast({
          variant: "destructive",
          title: "Archivo muy grande",
          description: "La fotografía no puede pesar más de 2MB."
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        form.setValue('photo', file);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPhotoPreview(null);
    form.setValue('photo', null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(() => resolve(true), 1500));
    
    setIsSubmitting(false);

    toast({
      title: 'Reporte Enviado',
      description:
        'Su reporte ha sido registrado exitosamente. Estado: Registrado.',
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
                  <SelectTrigger className="transition-all hover:bg-input/80 active:scale-[0.98]">
                    <SelectValue placeholder="Seleccione el tipo de reporte" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {reportTypes.map((type) => {
                    const Icon = getIcon(type.iconName);
                    return (
                      <SelectItem key={type.name} value={type.name}>
                        <div className="flex items-center gap-2">
                           <Icon className="h-4 w-4 text-muted-foreground" />
                           <span>{type.name}</span>
                        </div>
                      </SelectItem>
                    )
                  })}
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
        <FormField
          control={form.control}
          name="photo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fotografía (Opcional)</FormLabel>
              <FormControl>
                <>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                  />
                  {!photoPreview ? (
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full transition-all hover:bg-secondary active:scale-95"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Adjuntar una fotografía
                    </Button>
                  ) : (
                    <div className="relative w-full h-48 rounded-md border border-dashed flex justify-center items-center">
                      <Image
                        src={photoPreview}
                        alt="Vista previa"
                        layout="fill"
                        objectFit="cover"
                        className="rounded-md"
                      />
                       <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-md">
                         <Button type="button" size="icon" variant="destructive" onClick={removePhoto}>
                           <Trash2 className="h-5 w-5"/>
                         </Button>
                       </div>
                       <Badge variant="secondary" className="absolute top-2 right-2 border-green-500 bg-green-100 text-green-800">
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Cargada
                       </Badge>
                    </div>
                  )}
                </>
              </FormControl>
              <FormDescription>La imagen no debe pesar más de 2MB.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting} className="w-full transition-all hover:scale-[1.02] active:scale-100">
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          {isSubmitting ? 'Enviando...' : 'Enviar Reporte'}
        </Button>
      </form>
    </Form>
  );
}
