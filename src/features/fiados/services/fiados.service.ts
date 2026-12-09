import { FiadoItem } from '../../../shared/types/ui.types';

export const INITIAL_FIADOS: FiadoItem[] = [
  {
    id: 'f1',
    cliente: 'Doña María',
    detalle: 'Pan, leche y 2 huevos',
    montoPendiente: 6.0,
    fechaTexto: 'Ayer',
  },
  {
    id: 'f2',
    cliente: 'Don Carlos',
    detalle: 'Atún y fideos',
    montoPendiente: 4.5,
    fechaTexto: 'Hace 2 días',
  },
  {
    id: 'f3',
    cliente: 'Vecina Lucía',
    detalle: 'Aceite y azúcar',
    montoPendiente: 0,
    fechaTexto: 'Pagado hoy',
  },
];