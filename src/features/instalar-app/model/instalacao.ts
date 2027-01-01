"use client";

import { useSyncExternalStore } from "react";
import { abertoComoApp, ehIos } from "@/shared/lib/aparelho";

/** O Chrome e o Edge entregam este evento quando o site pode ser instalado; ainda não está nos tipos do DOM. */
type BeforeInstallPromptEvent = Event & { prompt: () => Promise<unknown> };

/** "direta": o navegador abre a instalação. "manual": no iPhone, só pelo menu Compartilhar. */
export type FormaDeInstalar = "direta" | "manual" | null;

let convite: BeforeInstallPromptEvent | null = null;
const ouvintes = new Set<() => void>();

// Fora do React porque o evento vem uma vez só e pode chegar antes de o botão existir.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (evento) => {
    evento.preventDefault();
    guardarConvite(evento as BeforeInstallPromptEvent);
  });
  window.addEventListener("appinstalled", () => guardarConvite(null));
}

function guardarConvite(novo: BeforeInstallPromptEvent | null): void {
  convite = novo;
  ouvintes.forEach((avisar) => avisar());
}

function observar(avisar: () => void): () => void {
  ouvintes.add(avisar);
  return () => ouvintes.delete(avisar);
}

function formaAtual(): FormaDeInstalar {
  if (abertoComoApp()) return null;
  if (convite) return "direta";
  return ehIos() ? "manual" : null;
}

export function useFormaDeInstalar(): FormaDeInstalar {
  return useSyncExternalStore(observar, formaAtual, () => null);
}

/** O convite só pode ser usado uma vez; se a pessoa recusar, o navegador manda outro depois. */
export async function instalar(): Promise<void> {
  const atual = convite;
  guardarConvite(null);
  await atual?.prompt();
}
