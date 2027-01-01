/** O iPad se apresenta como Mac; a tela de toque entrega. */
export function ehIos(): boolean {
  return (
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1)
  );
}

export function abertoComoApp(): boolean {
  return window.matchMedia("(display-mode: standalone)").matches;
}
