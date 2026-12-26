# The Bear AI · sitio web

Sitio de la agencia The Bear AI para clínicas de estética, dental y dermatología de todo México. Next.js (App Router), TypeScript y Tailwind CSS. Sin base de datos ni backend.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # pruebas (filtro, Radiografía, agenda, enlaces, cupos y formularios)
npm run build    # compilación de producción
```

## Datos de contacto

Copia `.env.example` a `.env.local` y llena los datos. Se leen en `lib/config.ts`. Mientras falte alguno, el sitio muestra un marcador visible como `[WHATSAPP]`.

| Variable | Qué es |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Dirección final del sitio: `https://thebeartree.com` (para Open Graph) |
| `NEXT_PUBLIC_WHATSAPP` | Número con código de país, sin signos (`523312345678`) |
| `NEXT_PUBLIC_CAL_URL` | Link de la llamada de 30 minutos en Cal.com |
| `NEXT_PUBLIC_INSTAGRAM` | Usuario, sin `@` |
| `NEXT_PUBLIC_CORREO` | Correo de contacto |
| `NEXT_PUBLIC_WEBHOOK_URL` | Opcional. Si se llena, el formulario también envía los datos ahí |

## Dónde está cada cosa

- **app/** tiene una carpeta por página: inicio, sistema, garantia, nosotros, preguntas, diagnostico y radiografia.
- **content/sitio.ts** contiene los textos y **content/filtro.ts** las opciones del filtro.
- **components/formularios/** tiene los dos formularios: diagnóstico y Radiografía de pacientes perdidos.
- **lib/cupos.ts** define los lugares disponibles y el límite mensual.
- **lib/filtro.ts** y **lib/enlaces-filtro.ts** contienen las reglas y arman los enlaces con la ficha.
- **lib/radiografia.ts** calcula el resultado de la Radiografía.
- **lib/agenda.ts** lee los horarios libres de Cal.com (el link debe tener la forma `https://cal.com/usuario/evento`).
- **content/casos.ts** contiene los casos autorizados. La ruta **/casos** se excluye del índice mientras la lista está vacía.
- **tests/** contiene las pruebas de la lógica del sitio.

## Marcadores pendientes

Todo dato que falta aparece entre corchetes y con fondo cobre claro. Búscalos con `grep -rn "\[[A-Z]" content app components lib`.

## A dónde llegan los datos

Sin `NEXT_PUBLIC_WEBHOOK_URL`, los datos llegan solo cuando la persona agenda en Cal.com o escribe por WhatsApp. Con esa variable, cada formulario completo también se envía ahí.
