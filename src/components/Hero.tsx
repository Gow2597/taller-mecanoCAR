'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Calendar } from 'lucide-react';
import Button from '@/components/ui/Button';
import { WORKSHOP_INFO } from '@/lib/utils';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Imagen de fondo */}
      <Image
        src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920&q=80"
        alt="Taller mecánico MecanoCAR"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Overlay degradado */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(3,7,18,0.92) 0%, rgba(3,7,18,0.75) 50%, rgba(3,7,18,0.5) 100%)',
        }}
      />

      {/* Contenido */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 pt-40">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-sm font-semibold text-orange-400">+20 años de experiencia</span>
          </motion.div>

          {/* Título */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.15}
            className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl text-balance"
          >
            Tu vehículo en las{' '}
            <span className="text-orange-500">mejores manos</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
            className="mt-6 text-lg text-gray-300 leading-relaxed max-w-xl"
          >
            Mecánica general, chapa y pintura de alta calidad en Buenos Aires. Diagnóstico
            computarizado y presupuesto sin cargo. Atendemos todas las marcas.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.45}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                document.getElementById('turnos')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <Calendar className="h-5 w-5" />
              Solicitar Turno
            </Button>
            <a
              href={WORKSHOP_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-8 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-white/10 active:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
            >
              <Phone className="h-5 w-5" />
              Llamar ahora
            </a>
          </motion.div>
        </div>
      </div>

      {/* Flecha animada */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
