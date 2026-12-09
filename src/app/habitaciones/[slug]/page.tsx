import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { Galeria } from "@/components/detalle/galeria";
import { PanelReserva } from "@/components/detalle/panel-reserva";
import { Politicas } from "@/components/detalle/politicas";
import { Check, FlechaIzq } from "@/components/iconos";
import {
  HABITACIONES,
  NO_INCLUYE,
  fotosReales,
  getHabitacion,
  incluye,
} from "@/lib/habitaciones";

/** La página se prerenderiza entera, así que no hace falta el shell instantáneo. */
export const instant = false;

export function generateStaticParams() {
  return HABITACIONES.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/habitaciones/[slug]">) {
  const { slug } = await params;
  const h = getHabitacion(slug);
  if (!h) return {};
  return {
    title: `Habitación ${h.nombre}`,
    description: h.descripcion,
    openGraph: { images: [h.fotos[0]?.src ?? "/fotos/fachada.jpg"] },
  };
}

export default async function DetalleHabitacion({
  params,
}: PageProps<"/habitaciones/[slug]">) {
  const { slug } = await params;
  const h = getHabitacion(slug);
  if (!h) notFound();

  const otras = HABITACIONES.filter((o) => o.slug !== h.slug);

  return (
    <>
      <Cabecera variante="detalle" />

      <main>
        <section className="mx-auto max-w-[1200px] px-5 pt-5">
          {/* Un solo enlace de vuelta, igual en móvil y escritorio: el cuadrito
              se rellena al pasar el mouse o al enfocar con el teclado. */}
          <Link
            href="/#habitaciones"
            className="group mb-3 inline-flex min-h-11 items-center gap-2.5 text-[16px] font-bold text-pino no-underline decoration-laguna decoration-2 underline-offset-[6px] hover:underline focus-visible:underline"
          >
            <span
              aria-hidden
              className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-pino text-pino group-hover:bg-pino group-hover:text-white group-focus-visible:bg-pino group-focus-visible:text-white"
            >
              <FlechaIzq size={16} />
            </span>
            Todas las habitaciones
          </Link>

          <Galeria fotos={fotosReales(h)} nombre={h.nombre} />
        </section>

        <section className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-x-14 gap-y-10 px-5 pt-10">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-9">
            <div className="flex flex-col gap-2.5">
              <span className="text-[14px] font-bold tracking-[0.12em] text-laguna">
                {h.ideal}
              </span>
              <h1 className="titulo m-0 text-[clamp(34px,4.4vw,52px)] leading-[1.05]">
                Habitación {h.nombre}
              </h1>
              <p className="m-0 max-w-[620px] text-[19px] leading-[1.55] text-cuerpo">
                {h.descripcion}
              </p>
              <p className="m-0 mt-1 text-[16px] font-bold text-pino">
                {h.capacidad} · {h.camas} · {h.tamano}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-10 gap-y-6 rounded-xl bg-oliva-50 p-6">
              <div className="flex flex-[1_1_280px] flex-col gap-3">
                <h2 className="m-0 text-[18px] text-pino">Qué incluye tu tarifa</h2>
                {incluye(h).map((t) => (
                  <div key={t} className="flex gap-2.5 text-[16px] leading-[1.45]">
                    <span className="mt-px flex shrink-0 text-oliva">
                      <Check size={20} />
                    </span>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-[1_1_220px] flex-col gap-3">
                <h2 className="m-0 text-[18px] text-pino">No incluye</h2>
                {NO_INCLUYE.map((t) => (
                  <div
                    key={t}
                    className="flex gap-2.5 text-[16px] leading-[1.45] text-cuerpo"
                  >
                    <span
                      aria-hidden
                      className="w-5 shrink-0 text-center font-bold text-[#8a4a2a]"
                    >
                      –
                    </span>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <Politicas />
          </div>

          <PanelReserva habitacion={h} />
        </section>

        <section className="mx-auto max-w-[1200px] px-5 pt-12 pb-10 dc:pt-[72px] dc:pb-[88px]">
          <h2 className="titulo m-0 mb-5 text-[28px]">Otras habitaciones</h2>
          {/* En móvil el diseño lo pasa a carrusel, sangrado hasta el borde. */}
          <div className="-mr-5 flex gap-3.5 overflow-x-auto pr-5 pb-1.5 dc:mr-0 dc:grid dc:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] dc:gap-5 dc:overflow-visible dc:pr-0 dc:pb-0">
            {otras.map((o) => {
              const foto = o.fotos[0];
              return (
                <Link
                  key={o.slug}
                  href={`/habitaciones/${o.slug}`}
                  className="flex w-[200px] shrink-0 flex-col gap-2 text-tinta no-underline dc:w-auto dc:shrink dc:gap-2.5"
                >
                  <div
                    className="relative aspect-[4/3] overflow-hidden rounded-[10px]"
                    style={{ background: o.bg }}
                  >
                    {foto.src && (
                      <Image
                        src={foto.src}
                        alt=""
                        fill
                        sizes="(max-width: 760px) 200px, 25vw"
                        className="object-cover"
                        style={
                          foto.zoom
                            ? {
                                transform: `scale(${foto.zoom.escala})`,
                                transformOrigin: foto.zoom.origen,
                              }
                            : undefined
                        }
                      />
                    )}
                  </div>
                  <strong className="titulo text-[21px] font-normal">{o.nombre}</strong>
                  <span className="text-[15px] text-apagado">
                    {o.capacidad} ·{" "}
                    <strong className="text-terracota-700">S/ {o.precio}</strong> la
                    noche
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <Pie barraFija />
    </>
  );
}
