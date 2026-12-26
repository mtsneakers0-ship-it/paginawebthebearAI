import type { Metadata } from "next";
import { ConMarcadores } from "@/components/Marcadores";
import { Portada, Seccion } from "@/components/sitio/Bloques";
import { CONTACTO } from "@/lib/config";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Cómo The Bear AI trata los datos personales que nos compartes.",
  alternates: { canonical: "/aviso-de-privacidad/" },
};

const secciones: { titulo: string; parrafos: string[] }[] = [
  {
    titulo: "Quién es el responsable",
    parrafos: [
      "[RAZÓN SOCIAL], con domicilio en [DOMICILIO], en Guadalajara, Jalisco, es responsable del tratamiento de tus datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.",
    ],
  },
  {
    titulo: "Qué datos recabamos",
    parrafos: [
      "Si tu clínica califica o requiere revisión, el formulario de diagnóstico te pide tu nombre, el nombre de la clínica, el estado, el municipio y tu número de WhatsApp. También incluye tus respuestas a las preguntas. Tú envías esos datos a WhatsApp o a Cal.com al hacer clic en el enlace correspondiente.",
      "La Radiografía de pacientes perdidos te pide los mismos datos y el giro de tu clínica. El resultado se calcula en tu navegador. Nos llega solo si decides enviarlo por WhatsApp.",
      "No pedimos datos personales sensibles, financieros ni patrimoniales.",
    ],
  },
  {
    titulo: "Para qué los usamos",
    parrafos: [
      "Para contactarte por WhatsApp, darte tu diagnóstico, agendar una llamada y enviarte una propuesta. Solo usamos tus datos para eso.",
    ],
  },
  {
    titulo: "Con quién los compartimos",
    parrafos: [
      "No vendemos ni compartimos tus datos con terceros para fines publicitarios. Pueden tratarlos proveedores que nos prestan servicios necesarios para atenderte, como el servicio de agenda y el de mensajería: [PROVEEDORES].",
    ],
  },
  {
    titulo: "Tus derechos",
    parrafos: [
      `Puedes acceder, rectificar o cancelar tus datos, u oponerte a su uso (derechos ARCO). También puedes revocar tu consentimiento en cualquier momento. Para hacerlo, escríbenos a ${CONTACTO.correo} y te respondemos en un plazo máximo de 20 días hábiles.`,
    ],
  },
  {
    titulo: "Cookies y medición",
    parrafos: [
      "Si llegas desde uno de nuestros videos, tu navegador guarda el código de ese video hasta que cierras la pestaña, para saber qué video te trajo. No te identifica.",
      "[COOKIES O MEDICIÓN: describir si se usan, y cuáles, antes de publicar].",
    ],
  },
  {
    titulo: "Cambios a este aviso",
    parrafos: [
      "Si cambiamos este aviso, publicaremos la nueva versión en esta misma página. Última actualización: [FECHA DE ACTUALIZACIÓN].",
    ],
  },
];

export default function AvisoDePrivacidad() {
  return (
    <>
      <Portada titulo="Aviso de privacidad" />
      <Seccion fondo="niebla">
        <div className="max-w-3xl">
          <p className="rounded-bear border border-dashed border-borde p-4">
            <ConMarcadores texto="[REVISIÓN LEGAL PENDIENTE]" /> Este es un texto base. Debe revisarlo un
            abogado y llenarse con los datos reales.
          </p>
          {secciones.map((s) => (
            <section key={s.titulo} className="mt-10">
              <h2 className="text-[26px] leading-tight">{s.titulo}</h2>
              {s.parrafos.map((p) => (
                <p key={p} className="mt-3 text-suave"><ConMarcadores texto={p} /></p>
              ))}
            </section>
          ))}
        </div>
      </Seccion>
    </>
  );
}
