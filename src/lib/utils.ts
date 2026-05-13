import { z } from 'zod';

// TODO: El cliente debe reemplazar estos datos con los reales del taller
export const WORKSHOP_INFO = {
  name: 'MecanoCAR',
  phone: '+54 11 XXXX-XXXX',           // Reemplazar con número real
  phoneHref: 'tel:+5411XXXXXXXX',       // Reemplazar con número real
  email: 'contacto@mecanocar.com.ar',   // Reemplazar con email real
  address: 'Av. Ejemplo 1234, Buenos Aires, Argentina', // Reemplazar con dirección real
  addressMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.016849395266!2d-58.38375792432088!3d-34.60373885716339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5edb%3A0x11bead4e234e558b!2sObelisco!5e0!3m2!1ses!2sar!4v1715000000000', // Reemplazar con iframe URL del mapa del taller
  schedule: {
    weekdays: 'Lunes a Viernes: 8:00 – 18:00',
    saturday: 'Sábado: 8:00 – 13:00',
    sunday: 'Domingo: Cerrado',
  },
} as const;

// Schema de turno compartido entre cliente y servidor (única fuente de verdad)
export const appointmentSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(80, 'El nombre es demasiado largo'),
  phone: z
    .string()
    .min(8, 'Ingresá un teléfono válido')
    .max(20, 'El teléfono es demasiado largo')
    .regex(/^[\d\s\+\-\(\)]+$/, 'Solo se permiten números, espacios y + - ( )'),
  vehicle: z
    .string()
    .min(3, 'Ingresá la marca y modelo del vehículo')
    .max(80, 'Descripción demasiado larga'),
  serviceType: z.enum(
    ['mecanica', 'chapa', 'pintura', 'diagnostico'],
    { errorMap: () => ({ message: 'Seleccioná un tipo de servicio' }) }
  ),
  date: z
    .string()
    .min(1, 'Seleccioná una fecha sugerida')
    .refine((val) => {
      const selected = new Date(val);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }, 'La fecha no puede ser anterior a hoy'),
  comments: z.string().max(500, 'Los comentarios no pueden superar 500 caracteres').optional(),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;

export const SERVICE_LABELS: Record<AppointmentFormData['serviceType'], string> = {
  mecanica: 'Mecánica General',
  chapa: 'Chapa',
  pintura: 'Pintura',
  diagnostico: 'Diagnóstico Computarizado',
};

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
