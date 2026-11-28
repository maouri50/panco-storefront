import React from "react";

type PancoLogoProps = {
  variant?: "light" | "dark";
  markOnly?: boolean;
};

export function PancoLogo({ variant = "dark", markOnly = false }: PancoLogoProps) {
  return (
    <span className={`panco-logo panco-logo--${variant}${markOnly ? " panco-logo--mark" : ""}`}>
      <svg className="panco-logo__mark" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20.5" />
        <path d="M19 14h10 M24 14v20 M19 34h10" />
      </svg>
      {!markOnly && <span className="panco-logo__type">Interpanco</span>}
    </span>
  );
}
