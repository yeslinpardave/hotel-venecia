import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { Hero } from "@/components/inicio/hero";
import { Ventajas } from "@/components/inicio/ventajas";
import { Habitaciones } from "@/components/inicio/habitaciones";
import { ElHotel } from "@/components/inicio/el-hotel";
import { Preguntas } from "@/components/inicio/preguntas";
import { Contacto } from "@/components/inicio/contacto";
import { BotonWhatsApp } from "@/components/boton-whatsapp";
import { OndaLarga } from "@/components/iconos";

export default function Inicio() {
  return (
    <>
      <Cabecera />
      <main>
        <Hero />
        <Ventajas />
        <Habitaciones />
        <OndaLarga className="mx-auto mt-[72px] block h-5 w-full max-w-[1160px] text-laguna" />
        <ElHotel />
        <Preguntas />
        <Contacto />
      </main>
      <Pie />
      <BotonWhatsApp />
    </>
  );
}
