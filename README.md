# Hotel Venecia — Huánuco

Web del Hotel Venecia hecha en **Next.js 16 (App Router) + TypeScript + Tailwind v4**,
a partir del diseño del canvas *"Web para hotel boutique"* (tableros `venecia/*`).

```powershell
npm run dev    # http://localhost:3000
npm run build  # las 6 páginas salen estáticas
```

## Mapa del proyecto

| Archivo | Qué es |
| --- | --- |
| `src/app/page.tsx` | Inicio: hero + buscador, ventajas, 5 habitaciones, el hotel, FAQ, contacto |
| `src/app/habitaciones/[slug]/page.tsx` | Detalle de habitación (una página por tipo, prerenderizada) |
| `src/lib/habitaciones.ts` | **Catálogo**: precios, capacidades, textos, fotos y preguntas frecuentes |
| `src/lib/site.ts` | **Datos de contacto**: WhatsApp, teléfono, correo, dirección, redes |
| `src/components/reserva-context.tsx` | Fechas y personas compartidas por toda la web |
| `src/app/globals.css` | Paleta, tipografías y los estilos de botones y campos |

Las fechas y el número de personas se guardan en un contexto, así que el huésped
elige una vez en el inicio y el mensaje de WhatsApp de cualquier habitación ya va
con sus datos. No hay motor de reservas: todo cae en WhatsApp o en el teléfono.

## Antes de publicar

Los textos entre corchetes vienen del diseño y están a propósito: son los datos
que faltan por confirmar con el dueño.

1. **`src/lib/site.ts`** — `whatsapp` está vacío: pon el número en formato
   internacional sin "+" (ej. `"51987654321"`). Faltan también teléfono, correo
   y los enlaces de Facebook e Instagram.
2. **`src/lib/habitaciones.ts`** — confirmar plazas de cada cama, metros
   cuadrados, vista, si la Suite tiene jacuzzi y las respuestas de las FAQ
   (horarios de desayuno y check-in, pagos, cochera, mascotas).
3. **Precios** — la Suite figura a S/ 73, por debajo de la Individual (S/ 87).
   Viene así del diseño; conviene verificarlo.
4. **Fotos** — hay 8 fotos reales en `public/fotos/`. Las que faltan (baños,
   escritorios, desayuno servido) se ven como marcadores grises con su etiqueta;
   basta añadir el `src` en el catálogo para que aparezcan.
5. **Dominio** — `metadataBase` en `src/app/layout.tsx` apunta a
   `https://hotelvenecia.pe`: cámbialo por el dominio real.
