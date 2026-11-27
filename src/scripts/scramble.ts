/**
 * Efecto "decodificar" tipo cyberpunk: el texto aparece de izquierda a
 * derecha y los caracteres aún no revelados muestran glifos al azar.
 *
 * Uso: agrega `data-scramble` a un elemento sin hijos (solo texto).
 * - `data-scramble-delay="1400"`: espera en ms antes de empezar.
 * Se ejecuta solo la primera vez que el elemento se ve. Si está dentro de
 * algo con `opacity-0` (terminal aún cerrada), espera a que se muestre.
 * Con "reducir movimiento" activo, el texto queda fijo.
 */
const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFXZ█▓▒░";
const FRAME_MS = 30;

export function scramble(el: HTMLElement) {
  const finalText = el.dataset.scrambleText ?? el.textContent ?? "";
  el.dataset.scrambleText = finalText;
  const delay = Number(el.dataset.scrambleDelay ?? 0);
  const duration = Math.min(1400, Math.max(500, finalText.length * 45));
  const frames = Math.ceil(duration / FRAME_MS);
  // Cada carácter se revela en un frame, con algo de azar para que no sea lineal.
  const revealAt = [...finalText].map(
    (_, i) =>
      Math.floor((i / finalText.length) * frames * 0.8) +
      Math.floor(Math.random() * frames * 0.2),
  );

  window.clearInterval(Number(el.dataset.scrambleTimer ?? 0));
  window.setTimeout(() => {
    let frame = 0;
    const timer = window.setInterval(() => {
      el.textContent = [...finalText]
        .map((char, i) => {
          if (char.trim() === "" || frame >= revealAt[i]) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      if (++frame > frames) {
        el.textContent = finalText;
        window.clearInterval(timer);
      }
    }, FRAME_MS);
    el.dataset.scrambleTimer = String(timer);
  }, delay);
}

/** Espera a que ningún ancestro tenga `opacity-0` y luego decodifica. */
function scrambleWhenShown(el: HTMLElement) {
  const hidden = el.closest<HTMLElement>(".opacity-0");
  if (!hidden) {
    scramble(el);
    return;
  }
  const watcher = new MutationObserver(() => {
    if (!hidden.classList.contains("opacity-0")) {
      watcher.disconnect();
      scrambleWhenShown(el);
    }
  });
  watcher.observe(hidden, { attributes: true, attributeFilter: ["class"] });
}

/** Activa el efecto en los `[data-scramble]`. Se puede llamar varias veces. */
export function initScramble(root: ParentNode = document) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = root.querySelectorAll<HTMLElement>(
    "[data-scramble]:not([data-scramble-bound])",
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // Una sola vez por elemento: deja de observarlo al primer avistamiento.
        observer.unobserve(entry.target);
        scrambleWhenShown(entry.target as HTMLElement);
      });
    },
    { threshold: 0.5 },
  );
  targets.forEach((el) => {
    el.dataset.scrambleBound = "";
    observer.observe(el);
  });
}
