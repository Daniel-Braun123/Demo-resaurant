"use client";

import Link from "next/link";
import type { ReactNode, PointerEvent } from "react";

export function MagneticButton({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  const move = (event: PointerEvent<HTMLAnchorElement>) => { if (!matchMedia("(pointer: fine)").matches) return; const rect = event.currentTarget.getBoundingClientRect(); const x = (event.clientX - rect.left - rect.width / 2) * 0.12; const y = (event.clientY - rect.top - rect.height / 2) * 0.12; event.currentTarget.style.transform = `translate3d(${x}px,${y}px,0)`; };
  const leave = (event: PointerEvent<HTMLAnchorElement>) => { event.currentTarget.style.transform = "translate3d(0,0,0)"; };
  return <Link href={href} className={secondary ? "button secondary" : "button primary"} onPointerMove={move} onPointerLeave={leave}><span>{children}</span></Link>;
}
