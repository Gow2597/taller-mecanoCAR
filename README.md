# MecanoCAR — Sitio Web Oficial

**Demo en vivo:** [taller-mecanocar.vercel.app](https://taller-mecanocar.vercel.app)

Sitio web MVP para **MecanoCAR**, taller mecánico integral (Mecánica, Chapa y Pintura) ubicado en Buenos Aires, Argentina.

Desarrollado por [PixelForge](https://pixelforge.com.ar).

---

## Stack

- **Next.js 14** (App Router)
- **TypeScript** estricto
- **Tailwind CSS**
- **Framer Motion** para animaciones
- **Zod** para validación de formularios (cliente + servidor, schema compartido)
- **Lucide React** para iconografía

---

## Instalación

### Requisitos previos

- Node.js ≥ 18
- pnpm ≥ 8

### Pasos

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd mecanocar

# 2. Instalar dependencias
# Nota: pnpm 11+ bloquea build scripts por seguridad.
# Si aparece ERR_PNPM_IGNORED_BUILDS, usar:
pnpm install --ignore-scripts

# 3. Levantar en modo desarrollo
pnpm dev
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000).

---

## Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `pnpm dev` | Servidor de desarrollo en `localhost:3000` |
| `pnpm build` | Compilación de producción |
| `pnpm start` | Servidor de producción (requiere build previo) |
| `pnpm lint` | Linting con ESLint |

---

## Variables de entorno futuras

Crear un archivo `.env.local` en la raíz con las siguientes variables cuando se implementen las integraciones:

```env
# Base de datos (PostgreSQL con Prisma o MongoDB con Mongoose)
DATABASE_URL="postgresql://user:password@host:5432/mecanocar"

# Envío de emails (Resend)
RESEND_API_KEY="re_xxxxxxxxxxxxxxxx"

# Webhook para automatización con n8n (CRM, WhatsApp, etc.)
N8N_WEBHOOK_URL="https://n8n.tudominio.com/webhook/mecanocar-turnos"
```

---

## Personalización del taller

Los datos del taller (teléfono, email, dirección) están centralizados en:

```
src/lib/utils.ts → constante WORKSHOP_INFO
```

Reemplazá los valores placeholder antes de publicar.

---

## Deploy en Vercel

1. Conectar el repositorio en [vercel.com](https://vercel.com)
2. Configurar las variables de entorno en el dashboard de Vercel
3. El deploy es automático en cada push a `main`

```bash
# Deploy manual con Vercel CLI
npm i -g vercel
vercel --prod
```

### Configuración en Vercel

- **Framework Preset**: Next.js
- **Build Command**: `pnpm build`
- **Output Directory**: `.next`
- **Install Command**: `pnpm install --ignore-scripts`

---

## Estructura del proyecto

```
src/
├── app/
│   ├── api/appointment/route.ts   # Endpoint POST para turnos
│   ├── layout.tsx                  # Metadata SEO global
│   ├── page.tsx                    # Home page
│   └── globals.css
├── components/
│   ├── Navbar.tsx                  # Navegación fija con scroll effect
│   ├── Hero.tsx                    # Sección principal con CTAs
│   ├── Services.tsx                # Grid de 3 servicios
│   ├── Gallery.tsx                 # Galería antes/después
│   ├── BookingForm.tsx             # Formulario de turnos con Zod
│   ├── Footer.tsx                  # Info de contacto + mapa
│   └── ui/
│       ├── Button.tsx              # Botón atómico (primary/secondary/outline)
│       └── Input.tsx               # Input con label y error inline
└── lib/
    └── utils.ts                    # WORKSHOP_INFO + Zod schema compartido
```

---

## Licencia

Propiedad de MecanoCAR. Todos los derechos reservados.
# taller-mecanoCAR
