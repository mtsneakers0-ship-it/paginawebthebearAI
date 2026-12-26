"use client";

import { useState } from "react";
import { calcularSinRespuesta } from "@/lib/calculadora";

export function CalculadoraInicio() {
  const [mensajes, setMensajes] = useState("15");
  const [tarde, setTarde] = useState("4");

  return (
    <div className="flex flex-col gap-5 self-start rounded-bear bg-papel p-[clamp(24px,3vw,36px)] text-tinta">
      <h3 className="text-2xl leading-tight">Haz la cuenta con tu clínica</h3>
      <label className="grid gap-2 text-[15px] font-semibold">
        Mensajes que recibes al día
        <input type="number" inputMode="numeric" min={0} className="campo" value={mensajes} onChange={(e) => setMensajes(e.target.value)} />
      </label>
      <label className="grid gap-2 text-[15px] font-semibold">
        De cada 10, cuántos contestas tarde o nunca
        <input type="number" inputMode="numeric" min={0} max={10} className="campo" value={tarde} onChange={(e) => setTarde(e.target.value)} />
      </label>
      <output className="block border-t border-linea pt-5">
        <span className="block font-titulo text-[64px] font-semibold leading-none tracking-[-0.025em]">
          {calcularSinRespuesta(mensajes, tarde).toLocaleString("es-MX")}
        </span>
        <span className="mt-1 block text-base text-suave">
          personas al mes esperando tu respuesta. Es una estimación con tus propios números.
        </span>
      </output>
    </div>
  );
}
