import { Inicio, Presentacion, Proceso } from "@/components/home/Secciones";
import { Cierre, Cifras, Preguntas } from "@/components/home/SeccionesFinales";
import { CalculadoraHome } from "@/components/home/CalculadoraHome";
import { FiltroHome } from "@/components/home/FiltroHome";

export default function Home() {
  return (
    <div className="home">
      <Inicio />
      <Presentacion />
      <Proceso />
      <Cifras />
      <CalculadoraHome />
      <FiltroHome />
      <Preguntas />
      <Cierre />
    </div>
  );
}