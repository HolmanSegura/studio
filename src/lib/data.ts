import type { User, Invoice, Report, Reservation, ReportTypeWithIcon } from './types';
import { subDays, format, addDays } from 'date-fns';
import { es } from 'date-fns/locale';

// Simulating a single logged-in user
const user: User = {
  id: 'user-1',
  name: 'Juan Pérez',
  unitNumber: 'A-101',
  hasDebt: true,
  balance: 350.5,
};

const invoices: Invoice[] = [
  {
    id: 'inv-1',
    concept: 'Gastos comunes - Mayo 2024',
    amount: 150.0,
    dueDate: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
    status: 'Vencido',
  },
  {
    id: 'inv-2',
    concept: 'Cuota especial - Arreglo ascensor',
    amount: 200.5,
    dueDate: format(addDays(new Date(), 15), 'yyyy-MM-dd'),
    status: 'Pendiente',
  },
  {
    id: 'inv-3',
    concept: 'Gastos comunes - Abril 2024',
    amount: 150.0,
    dueDate: format(subDays(new Date(), 40), 'yyyy-MM-dd'),
    status: 'Pagado',
  },
  {
    id: 'inv-4',
    concept: 'Gastos comunes - Marzo 2024',
    amount: 145.0,
    dueDate: format(subDays(new Date(), 70), 'yyyy-MM-dd'),
    status: 'Pagado',
  },
];

const reports: Report[] = [
  {
    id: 'rep-1',
    type: 'Daño en área común',
    description: 'Luz quemada en pasillo del piso 1.',
    createdAt: format(subDays(new Date(), 2), "d 'de' MMMM, yyyy", { locale: es }),
    status: 'Terminado',
  },
  {
    id: 'rep-2',
    type: 'Falla de equipo',
    description: 'La puerta del garaje no abre con el control.',
    createdAt: format(subDays(new Date(), 1), "d 'de' MMMM, yyyy", { locale: es }),
    status: 'Asignado',
  },
  {
    id: 'rep-3',
    type: 'Sugerencia',
    description: 'Instalar un nuevo basurero cerca de la piscina.',
    createdAt: format(new Date(), "d 'de' MMMM, yyyy", { locale: es }),
    status: 'Registrado',
  },
    {
    id: 'rep-4',
    type: 'Limpieza y mantenimiento',
    description: 'El piso del lobby está muy resbaloso.',
    createdAt: format(new Date(), "d 'de' MMMM, yyyy", { locale: es }),
    status: 'En proceso',
  },
];

const reservations: Reservation[] = [
  {
    id: 'res-1',
    commonArea: 'Salón Social',
    date: addDays(new Date(), 5),
  },
  {
    id: 'res-2',
    commonArea: 'Salón Social',
    date: addDays(new Date(), 12),
  },
  {
    id: 'res-3',
    commonArea: 'Salón Social',
    date: addDays(new Date(), 13),
  },
];

const reportTypes: ReportTypeWithIcon[] = [
    { name: 'Daño en área común', iconName: 'Wrench' },
    { name: 'Falla de equipo', iconName: 'Lightbulb' },
    { name: 'Limpieza y mantenimiento', iconName: 'Trash2' },
    { name: 'Seguridad', iconName: 'Shield' },
    { name: 'Sugerencia', iconName: 'MessageSquare' },
    { name: 'Otro', iconName: 'Info' },
];


// Simulate API calls
export const getUser = async (): Promise<User> => {
  return new Promise((resolve) => setTimeout(() => resolve(user), 50));
};

export const getInvoices = async (): Promise<Invoice[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(invoices), 50));
};

export const getReports = async (): Promise<Report[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(reports), 50));
};

export const getReservations = async (): Promise<Reservation[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(reservations), 50));
};

export const getReportTypesWithIcons = async (): Promise<ReportTypeWithIcon[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(reportTypes), 50));
};

export const getReportTypes = async (): Promise<string[]> => {
  return new Promise((resolve) =>
    setTimeout(
      () => resolve(reportTypes.map(rt => rt.name)),
      50
    )
  );
};
