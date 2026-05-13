import { Phone, Mail, MapPin, Clock, Wrench } from 'lucide-react';
import { WORKSHOP_INFO } from '@/lib/utils';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-gray-950 border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Columna 1: Info de contacto */}
          <div>
            {/* Logo */}
            <div className="mb-6 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500">
                <Wrench className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">
                Mecano<span className="text-orange-500">CAR</span>
              </span>
            </div>
            <p className="mb-6 text-sm text-gray-400 leading-relaxed">
              Taller mecánico integral en Buenos Aires. Mecánica, chapa y pintura con más de 20
              años de experiencia.
            </p>

            <ul className="space-y-3">
              <li>
                <a
                  href={WORKSHOP_INFO.phoneHref}
                  className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-orange-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-orange-500" />
                  {WORKSHOP_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${WORKSHOP_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-orange-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange-500" />
                  {WORKSHOP_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(WORKSHOP_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-gray-300 transition-colors hover:text-orange-400"
                >
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-orange-500" />
                  {WORKSHOP_INFO.address}
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 2: Horarios */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-base font-semibold text-white">
              <Clock className="h-4 w-4 text-orange-500" />
              Horarios de atención
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center justify-between gap-4 rounded-lg bg-gray-800/50 px-4 py-3">
                <span className="text-sm text-gray-400">Lun – Vie</span>
                <span className="text-sm font-medium text-white">8:00 – 18:00</span>
              </li>
              <li className="flex items-center justify-between gap-4 rounded-lg bg-gray-800/50 px-4 py-3">
                <span className="text-sm text-gray-400">Sábado</span>
                <span className="text-sm font-medium text-white">8:00 – 13:00</span>
              </li>
              <li className="flex items-center justify-between gap-4 rounded-lg bg-gray-800/50 px-4 py-3">
                <span className="text-sm text-gray-400">Domingo</span>
                <span className="text-sm font-medium text-red-400">Cerrado</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-gray-500">
              * Los turnos se confirman dentro del horario de atención.
            </p>
          </div>

          {/* Columna 3: Mapa */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-base font-semibold text-white">
              <MapPin className="h-4 w-4 text-orange-500" />
              Cómo llegar
            </h3>
            <div className="overflow-hidden rounded-xl border border-gray-700">
              <iframe
                src={WORKSHOP_INFO.addressMapUrl}
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación MecanoCAR en Google Maps"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {year} MecanoCAR. Todos los derechos reservados.
          </p>
          <p className="text-xs text-gray-500">
            Desarrollado por{' '}
            <span className="text-orange-500 font-medium">PixelForge</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
