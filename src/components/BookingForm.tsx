'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Loader2, CheckCircle2, AlertCircle, CalendarCheck } from 'lucide-react';
import { appointmentSchema, type AppointmentFormData } from '@/lib/utils';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

type FormState = 'idle' | 'loading' | 'success' | 'error';

const EMPTY_FORM: AppointmentFormData = {
  name: '',
  phone: '',
  vehicle: '',
  serviceType: 'mecanica',
  date: '',
  comments: '',
};

function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

export default function BookingForm() {
  const [formData, setFormData] = useState<AppointmentFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentFormData, string>>>({});
  const [formState, setFormState] = useState<FormState>('idle');
  const [successName, setSuccessName] = useState('');

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpiar el error del campo al editar
    if (errors[name as keyof AppointmentFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Validación cliente con Zod
    const result = appointmentSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof AppointmentFormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof AppointmentFormData;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setFormState('loading');
    setErrors({});

    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message ?? `Error ${res.status}`);
      }

      setSuccessName(result.data.name);
      setFormState('success');
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error('Error al enviar turno:', err);
      setFormState('error');
    }
  }

  if (formState === 'success') {
    return (
      <section id="turnos" className="py-20 lg:py-28 bg-gray-900">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-12">
            <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-green-400" />
            <h3 className="mb-2 text-2xl font-bold text-white">
              ¡Gracias, {successName}!
            </h3>
            <p className="text-gray-300 mb-8">
              Tu solicitud de turno fue recibida correctamente. Te contactaremos a la brevedad para
              confirmar la fecha.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setFormState('idle');
                setSuccessName('');
              }}
            >
              Solicitar otro turno
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="turnos" className="py-20 lg:py-28 bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Reservá tu lugar
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Pedí tu turno online
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Completá el formulario y te confirmamos el turno por WhatsApp o teléfono.
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-2xl"
        >
          <div className="rounded-2xl border border-gray-700/60 bg-gray-800/50 p-6 sm:p-8 lg:p-10">
            <div className="mb-6 flex items-center gap-3">
              <CalendarCheck className="h-6 w-6 text-orange-500" />
              <h3 className="text-lg font-bold text-white">Solicitud de turno</h3>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Fila: Nombre + Teléfono */}
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Nombre completo"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Juan García"
                  error={errors.name}
                  required
                  autoComplete="name"
                />
                <Input
                  label="Teléfono"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+54 11 1234-5678"
                  error={errors.phone}
                  required
                  autoComplete="tel"
                />
              </div>

              {/* Vehículo */}
              <Input
                label="Vehículo (marca y modelo)"
                name="vehicle"
                value={formData.vehicle}
                onChange={handleChange}
                placeholder="Toyota Corolla 2020"
                error={errors.vehicle}
                required
              />

              {/* Fila: Servicio + Fecha */}
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Select de servicio */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="serviceType" className="text-sm font-medium text-gray-300">
                    Tipo de servicio <span className="ml-1 text-orange-500">*</span>
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className={`w-full rounded-lg bg-gray-800 px-4 py-3 text-white border transition-colors duration-200 outline-none focus:ring-1 ${
                      errors.serviceType
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                        : 'border-gray-700 hover:border-gray-600 focus:border-orange-500 focus:ring-orange-500'
                    }`}
                  >
                    <option value="mecanica">Mecánica General</option>
                    <option value="chapa">Chapa</option>
                    <option value="pintura">Pintura</option>
                    <option value="diagnostico">Diagnóstico Computarizado</option>
                  </select>
                  {errors.serviceType && (
                    <p className="text-sm text-red-400" role="alert">
                      {errors.serviceType}
                    </p>
                  )}
                </div>

                {/* Fecha */}
                <Input
                  label="Fecha sugerida"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={getTodayString()}
                  error={errors.date}
                  required
                />
              </div>

              {/* Comentarios */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="comments" className="text-sm font-medium text-gray-300">
                  Comentarios adicionales{' '}
                  <span className="text-gray-500 font-normal">(opcional)</span>
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  value={formData.comments}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Describí brevemente el problema o consulta..."
                  className={`w-full rounded-lg bg-gray-800 px-4 py-3 text-white placeholder-gray-500 border transition-colors duration-200 outline-none resize-none focus:ring-1 ${
                    errors.comments
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                      : 'border-gray-700 hover:border-gray-600 focus:border-orange-500 focus:ring-orange-500'
                  }`}
                />
                {errors.comments && (
                  <p className="text-sm text-red-400" role="alert">
                    {errors.comments}
                  </p>
                )}
              </div>

              {/* Error global */}
              {formState === 'error' && (
                <div className="flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3">
                  <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                  <p className="text-sm text-red-300">
                    Hubo un error al enviar tu solicitud. Por favor intentá nuevamente o
                    comunicate por teléfono.
                  </p>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={formState === 'loading'}
                className="w-full"
              >
                {formState === 'loading' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <CalendarCheck className="h-5 w-5" />
                    Solicitar turno
                  </>
                )}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
