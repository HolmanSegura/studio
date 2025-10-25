import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  unitNumber: string;
  hasDebt: boolean;
  balance: number;
};

export type Invoice = {
  id: string;
  concept: string;
  amount: number;
  dueDate: string;
  status: 'Pagado' | 'Pendiente' | 'Vencido';
};

export type Report = {
  id: string;
  type: string;
  description: string;
  status: 'Registrado' | 'Asignado' | 'En proceso' | 'Terminado';
  createdAt: string;
};

export type Reservation = {
  id: string;
  commonArea: string;
  date: Date;
};

export type ReportTypeWithIcon = {
  name: string;
  iconName: string;
}
