import type { ReactNode } from "react";

export function Banda({
  children,
  id,
  className,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={["home-band", className].filter(Boolean).join(" ")}>
      <div className="home-column flex flex-col gap-5">{children}</div>
    </section>
  );
}