import { Link } from 'react-router-dom';
import {
  FiShoppingBag,
  FiCoffee,
  FiBookOpen,
  FiStar,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';

import Button from '../components/Button';
import Card from '../components/Card';

const heroHighlights = [
  { label: 'Kioskos activos', value: '12', detail: 'en todo el campus' },
  { label: 'Pedidos diarios', value: '480+', detail: 'gestionados en FoodHub' },
  { label: 'Platos reseñados', value: '160+', detail: 'opiniones verificadas' },
];


export default function Home() {
  return (
    <div className="min-h-screen bg-base-200">
      <section className="relative overflow-hidden rounded-b-[3rem] border-b border-orange-200/30 bg-linear-to-tr from-[#fb9157] via-[#ff6b77] to-[#f75c96] text-white shadow-lg">
        <div className="absolute left-1/2 top-10 h-40 w-40 -translate-x-1/2 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-48 w-48 rounded-full bg-orange-400/40 blur-[110px]" />
        <div className="container relative mx-auto flex flex-col gap-12 px-6 py-16 lg:flex-row lg:items-center lg:py-24">
          <div className="flex-1 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-sm font-semibold text-white backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-lime-300" />
              Ecosistema FoodHub
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl">
              Come bien en el campus con una experiencia moderna y clara
            </h1>
            <p className="max-w-2xl text-lg text-white/95 drop-shadow-sm">
              La nueva interfaz combina DaisyUI, Shadcn/UI y Aceternity UI para mostrar menús,
              kioskos y reseñas con componentes consistentes y agradables.
            </p>
            <div className="flex flex-col gap-4 text-center sm:flex-row sm:text-left">
              <Link
                to="/productos"
                className="btn btn-lg font-bold text-sm shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 bg-linear-to-r from-white to-orange-100 text-orange-600 border-0 hover:from-white/95 hover:to-orange-200 rounded-lg inline-flex items-center justify-center gap-2"
              >
                <FiShoppingBag className="text-xl" />
                Explorar productos
              </Link>
              <Button
                variant="secondary"
                className="btn btn-lg font-bold text-sm shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 bg-linear-to-r from-lime-300 to-yellow-300 text-emerald-700 border-0 hover:from-lime-400 hover:to-yellow-400 rounded-lg inline-flex gap-2"
                onClick={() => window.scrollTo({ top: 700, behavior: 'smooth' })}
              >
                <FiStar className="text-xl" />
                Ver experiencias
              </Button>
            </div>
            <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
              {heroHighlights.map(item => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/50 bg-white/95 p-4 text-neutral-900 shadow-md shadow-orange-300/30"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary/70">
                    {item.label}
                  </p>
                  <p className="text-3xl font-black text-primary">{item.value}</p>
                  <p className="text-xs text-neutral-500">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <div className="relative">
              {/* Tarjeta principal con diseño moderno */}
              <div className="relative overflow-hidden rounded-3xl bg-white/95 backdrop-blur-sm shadow-2xl shadow-orange-500/20 border border-white/50">
                {/* Gradiente decorativo superior */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-br from-orange-400/20 via-pink-400/20 to-rose-400/20" />
                
                <div className="relative p-8">
                  {/* Badge superior */}
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs font-light uppercase tracking-wider text-black">
                      Próximo pedido
                    </span>
                  </div>

                  {/* Título principal */}
                  <h3 className="mb-3 text-4xl font-light text-black leading-tight">
                    Wrap Mediterráneo
                  </h3>
                  
                  {/* Tiempo de retiro */}
                  <div className="mb-8 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="font-light text-black">Listo para retiro en 12 min</span>
                  </div>

                  {/* Sección de resumen */}
                  <div className="rounded-2xl border-2 border-primary/20 bg-white p-6 shadow-lg">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-light uppercase tracking-wide text-black">
                        Resumen rápido
                      </p>
                      <div className="rounded-full bg-success/20 px-3 py-1">
                        <span className="text-xs font-light text-black">Recomendado</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                            <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          </div>
                          <span className="font-light text-black">Fila estimada</span>
                        </div>
                        <span className="text-lg font-light text-black">4 min</span>
                      </div>
                      
                      <div className="flex items-center gap-3 rounded-xl bg-success/10 p-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/20">
                          <svg className="h-4 w-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                        </div>
                        <p className="flex-1 text-sm font-light text-black">
                          +28 reseñas positivas esta semana
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <FiShoppingBag className="text-3xl text-primary" />,
              title: 'Productos',
              description: 'Descubre una amplia variedad de productos',
              href: '/productos',
            },
            {
              icon: <FiCoffee className="text-3xl text-primary" />,
              title: 'Kioskos',
              description: 'Encuentra todos los kioskos del campus',
              href: '/kioskos',
            },
            {
              icon: <FiBookOpen className="text-3xl text-primary" />,
              title: 'Menús',
              description: 'Consulta menús organizados por día',
              href: '/menus',
            },
            {
              icon: <FiStar className="text-3xl text-primary" />,
              title: 'Reseñas',
              description: 'Lee opiniones reales de otros estudiantes',
              href: '/resenas',
            },
          ].map(feature => (
            <Card
              key={feature.title}
              className="card border border-base-200 bg-base-100 text-center shadow-lg transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mb-4 text-base-content/70">{feature.description}</p>
              <Link to={feature.href} className="btn btn-link text-primary no-underline">
                Ver {feature.title.toLowerCase()} →
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-primary mb-3">
              Experiencias
            </p>
            <h2 className="text-4xl font-black text-base-content mb-4">
              Componentes de Aceternity UI integrados en FoodHub
            </h2>
            <p className="max-w-2xl mx-auto text-base text-base-content/70">
              Las tarjetas Bento permiten destacar procesos esenciales con micro-interacciones y
              layouts responsivos pensados para estudiantes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Opiniones confiables */}
            <div className="group relative overflow-hidden rounded-2xl border border-base-200 bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-32 w-32 -translate-y-16 translate-x-16 rounded-full bg-primary/10 blur-3xl transition-transform duration-500 group-hover:scale-150" />
              <div className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <FiUsers className="text-3xl" />
                </div>
                <h3 className="mb-3 text-2xl font-bold text-base-content">Opiniones confiables</h3>
                <p className="text-base-content/70 leading-relaxed">
                  Los estudiantes califican sabor, precio y fila promedio con el nuevo flujo de reseñas.
                </p>
              </div>
            </div>

            {/* Alertas automáticas */}
            <div className="group relative overflow-hidden rounded-2xl border border-base-200 bg-linear-to-br from-orange-500 via-amber-400 to-rose-400 p-8 text-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <div className="absolute inset-0 bg-linear-to-br from-orange-600/20 to-rose-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10">
                <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/80">
                  Planificación FoodHub
                </p>
                <h3 className="mb-4 text-2xl font-bold">Alertas automáticas</h3>
                <p className="mb-6 text-lg leading-relaxed text-white/95">
                  Recibe alertas automáticas sobre nuevos combos y disponibilidad limitada.
                </p>
                <p className="text-sm text-white/80">
                  Conoce qué kiosko servirá tu plato favorito y planifica tu semana.
                </p>
              </div>
            </div>
          </div>

          {/* Recomendado hoy - Ocupa todo el ancho */}
          <div className="mt-6 rounded-2xl border border-primary/20 bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 p-8 shadow-lg transition-all duration-300 hover:shadow-xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                  Recomendado hoy
                </p>
                <h3 className="mb-3 text-3xl font-black text-base-content">
                  Arepa veggie + café frío
                </h3>
                <p className="text-base text-base-content/70">
                  Algoritmos de Shadcn + Aceternity UI para anticipar tus antojos
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                  <FiTrendingUp className="text-2xl text-primary" />
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase text-base-content/60">Sugerencias</p>
                  <p className="text-lg font-bold text-primary">Inteligentes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


