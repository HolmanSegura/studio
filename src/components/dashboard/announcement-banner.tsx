import { Megaphone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AnnouncementBanner() {
  return (
    <div className="bg-secondary text-secondary-foreground sticky top-0 z-40 w-full border-b">
      <div className="container mx-auto">
        <Card className="rounded-none border-0 border-b bg-transparent shadow-none">
          <CardContent className="p-3">
            <div className="flex items-center gap-3">
              <Megaphone className="h-5 w-5 text-primary" />
              <div className="flex-grow text-sm">
                <span className="font-semibold">Aviso Importante:</span> Mantenimiento programado de la piscina el próximo Sábado. Estará cerrada de 8 AM a 2 PM.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
