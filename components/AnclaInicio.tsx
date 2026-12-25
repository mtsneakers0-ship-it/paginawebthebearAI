"use client";

import type { ReactNode } from "react";

export function AnclaInicio({
  destino,
  className,
  children,
}: {
  destino: "filtro" | "para-quien";
  className?: string;
  children: ReactNode;
}) {
  const hash = "#" + destino;

  return (
    <a
      href={"/" + hash}
      className={className}
      onClick={(e) => {
        if (
          window.location.pathname === "/" && window.location.search &&
          e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
        ) {
          e.preventDefault();
          document.getElementById(destino)?.scrollIntoView();
        }
      }}
    >
      {children}
    </a>
  );
}