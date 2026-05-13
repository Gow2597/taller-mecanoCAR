'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

type GalleryState = 'antes' | 'despues';

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: 'Reparación de carrocería',
    description: 'Abolladuras laterales y pintura completa',
    before: {
      src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      alt: 'Auto con abolladuras antes de la reparación',
    },
    after: {
      src: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&q=80',
      alt: 'Auto restaurado después de chapa y pintura',
    },
  },
  {
    id: 2,
    title: 'Detailing profesional',
    description: 'Pulido, plastificado y restauración del color',
    before: {
      src: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=800&q=80',
      alt: 'Pintura oxidada antes del pulido',
    },
    after: {
      src: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
      alt: 'Pintura reluciente después del pulido profesional',
    },
  },
];

function GalleryCard({ item }: { item: GalleryItem }) {
  const [view, setView] = useState<GalleryState>('antes');
  const current = view === 'antes' ? item.before : item.after;

  return (
    <div className="rounded-2xl border border-gray-700/60 bg-gray-800/50 overflow-hidden">
      {/* Badge de estado */}
      <div className="relative">
        <div className="aspect-[4/3] relative overflow-hidden">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            className="object-cover transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Badge */}
          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                view === 'antes'
                  ? 'bg-gray-900/80 text-gray-300 backdrop-blur-sm'
                  : 'bg-orange-500/90 text-white backdrop-blur-sm'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  view === 'antes' ? 'bg-gray-400' : 'bg-white'
                }`}
              />
              {view === 'antes' ? 'Antes' : 'Después'}
            </span>
          </div>
        </div>
      </div>

      {/* Contenido inferior */}
      <div className="p-5">
        <h3 className="font-bold text-white mb-0.5">{item.title}</h3>
        <p className="text-sm text-gray-400 mb-4">{item.description}</p>

        {/* Toggle pills */}
        <div className="flex gap-2">
          {(['antes', 'despues'] as GalleryState[]).map((state) => (
            <button
              key={state}
              onClick={() => setView(state)}
              className={`flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition-colors duration-200 ${
                view === state
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600 hover:text-white'
              }`}
            >
              {state === 'despues' ? 'Después' : 'Antes'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="galeria" className="py-20 lg:py-28 bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Nuestro trabajo
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Resultados que hablan solos
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Hacé clic en &quot;Antes&quot; y &quot;Después&quot; para ver la diferencia que hacemos en cada trabajo.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid gap-6 md:grid-cols-2"
        >
          {GALLERY_ITEMS.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
