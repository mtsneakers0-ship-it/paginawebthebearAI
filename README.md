# The Bear AI · sitio web

Sitio de la agencia The Bear AI (Guadalajara). Next.js (App Router), TypeScript y Tailwind CSS. Sin base de datos ni backend.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # pruebas (filtro, enlaces, cupos, calculadoras y formulario)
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

- **content/home.ts** contiene los textos del inicio, los sectores y las preguntas del filtro.
- **lib/cupos.ts** define los lugares disponibles y el límite mensual.
- **lib/filtro.ts** y **lib/enlaces-filtro.ts** contienen las reglas y arman los enlaces con la ficha.
- **content/casos.ts** contiene los casos autorizados. La ruta **/casos** se excluye del índice mientras la lista está vacía.
- **tests/** contiene las pruebas de la lógica del sitio.

## Marcadores pendientes

Todo dato que falta aparece entre corchetes y con fondo naranja claro. Búscalos con `grep -rn "\[[A-Z]" content app components lib`.
