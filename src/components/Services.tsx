'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Wrench, PaintBucket, Cpu } from 'lucide-react';

const SERVICES = [
  {
    icon: Wrench,
    title: 'Mecánica General',
    description:
      'Mantenimiento preventivo y correctivo para todo tipo de vehículos. Trabajamos con repuestos originales y de calidad certificada.',
    features: [
      'Cambio de aceite y filtros',
      'Sistema de frenos y suspensión',
      'Motor y transmisión',
      'Dirección y tren delantero',
    ],
  },
  {
    icon: PaintBucket,
    title: 'Chapa y Pintura',
    description:
      'Restauración estética de carrocería con cabina de pintura climatizada. Igualamos el color original de fábrica con precisión.',
    features: [
      'Reparación de abolladuras',
      'Pintura al horno completa o parcial',
      'Masillado y preparación de superficie',
      'Pulido y plastificado final',
    ],
  },
  {
    icon: Cpu,
    title: 'Diagnóstico Computarizado',
    description:
      'Equipo de diagnóstico multimarca de última generación para identificar fallas con precisión y sin pérdidas de tiempo.',
    features: [
      'Lectura y borrado de códigos de error',
      'Análisis de sensores en tiempo real',
      'Calibración de unidades de control',
      'Informe técnico detallado',
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: 'easeOut' },
  }),
};

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="servicios" className="py-20 lg:py-28 bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Lo que hacemos
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Servicios integrales para tu vehículo
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Un taller completo bajo un mismo techo. Sin derivaciones, sin excusas.
          </p>
        </div>

        {/* Grid de cards */}
        <div ref={ref} className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="group rounded-2xl border border-gray-700/60 bg-gray-800/50 p-8 transition-all duration-300 hover:border-orange-500/50 hover:bg-gray-800"
              >
                {/* Icono */}
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500/20 transition-colors">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-gray-400">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2.5">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
