"use client";

import { useEffect } from "react";
// Em toda página: o convite de instalação pode chegar já na tela de login, e vem uma vez só.
import "../model/instalacao";

/** Só em produção: no desenvolvimento, a página "sem internet" esconderia o servidor parado. */
export function RegistrarServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch((error: unknown) => {
      console.error("Não foi possível registrar o service worker", error);
    });
  }, []);

  return null;
}
