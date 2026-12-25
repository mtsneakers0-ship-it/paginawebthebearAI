"use client";

import { useState } from "react";
import { calculadora } from "@/content/home";
import { calcularSinRespuesta } from "@/lib/calculadora";
import { Banda } from "./Banda";

export function CalculadoraHome() {
  const [mensajes, setMensajes] = useState("15");
  const [tarde, setTarde] = useState("4");

  return (
    <Banda>
      <h2>{calculadora.titulo}</h2>
      <label className="flex flex-col gap-1.5 font-semibold">
        {calculadora.mensajes}
        <input
          className="home-input"
          type="number"
          inputMode="numeric"
          min={0}
          value={mensajes}
          onChange={(e) => setMensajes(e.target.value)}
        />
      </label>
      <label className="flex flex-col gap-1.5 font-semibold">
        {calculadora.tarde}
        <input
          className="home-input"
          type="number"
          inputMode="numeric"
          min={0}
          max={10}
          value={tarde}
          onChange={(e) => setTarde(e.target.value)}
        />
      </label>
      <output className="block rounded-bear bg-carbon p-6 text-hueso" aria-live="polite" aria-atomic="true">
        <strong className="home-number block text-5xl leading-none">
          {calcularSinRespuesta(mensajes, tarde)}
        </strong>
        <span className="mt-1.5 block">{calculadora.resultado}</span>
      </output>
    </Banda>
  );
}