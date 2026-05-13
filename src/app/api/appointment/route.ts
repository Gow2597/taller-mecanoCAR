import { NextRequest, NextResponse } from 'next/server';
import { appointmentSchema } from '@/lib/utils';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validar con el mismo schema Zod que usa el cliente
    const result = appointmentSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          message: 'Datos inválidos',
          issues: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, phone, vehicle, serviceType, date, comments } = result.data;

    // TODO: Persistir en base de datos (PostgreSQL con Prisma o MongoDB con Mongoose)
    // Ejemplo:
    // await db.appointment.create({ data: result.data });

    // TODO: Enviar email de confirmación al cliente y al taller
    // Ejemplo con Resend:
    // await resend.emails.send({
    //   from: 'turnos@mecanocar.com.ar',
    //   to: [email, 'taller@mecanocar.com.ar'],
    //   subject: `Nuevo turno: ${name}`,
    //   react: AppointmentEmailTemplate({ name, vehicle, date }),
    // });

    // TODO: Disparar webhook a n8n para automatización de CRM / WhatsApp
    // Ejemplo:
    // await fetch(process.env.N8N_WEBHOOK_URL!, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(result.data),
    // });

    console.info(`[appointment] Nueva solicitud de turno: ${name} – ${vehicle} – ${date}`);

    return NextResponse.json(
      {
        message: `¡Gracias, ${name}! Tu solicitud de turno fue recibida. Te contactaremos para confirmar tu cita para el ${vehicle} el día ${date}.`,
        data: {
          name,
          phone,
          vehicle,
          serviceType,
          date,
          comments,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[appointment] Error inesperado:', err);
    return NextResponse.json(
      { message: 'Error interno del servidor. Por favor intentá nuevamente.' },
      { status: 500 }
    );
  }
}
