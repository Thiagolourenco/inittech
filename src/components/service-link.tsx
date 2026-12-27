"use client";

import type { ReactNode } from "react";
import type { ServiceId } from "@/content/site";

export const SERVICE_EVENT = "inittech:select-service";

export function ServiceLink({
  service,
  className,
  children,
}: {
  service: ServiceId;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#contato"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: service }))}
    >
      {children}
    </a>
  );
}
