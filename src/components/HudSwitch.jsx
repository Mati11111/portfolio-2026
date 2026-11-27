/**
 * Interruptor con estética HUD: etiqueta chica arriba y celdas segmentadas.
 * La celda activa se ve invertida con una marca naranja abajo.
 *
 * @param {object} props
 * @param {string} props.label Etiqueta técnica (ej. "MODE").
 * @param {string[]} props.options Textos de las celdas (ej. ["LT", "DK"]).
 * @param {number} props.activeIndex Índice de la celda activa.
 * @param {() => void} props.onToggle Acción al hacer clic.
 * @param {string} props.ariaLabel Texto accesible del botón.
 * @param {boolean} [props.checked] Si se define, el botón actúa como role="switch".
 * @param {boolean} [props.busy] Muestra la animación de cambio en curso.
 * @example
 * <HudSwitch label="MODE" options={["LT", "DK"]} activeIndex={1} onToggle={toggle} ariaLabel="Activar modo claro" checked />
 */
export default function HudSwitch({
  label,
  options,
  activeIndex,
  onToggle,
  ariaLabel,
  checked,
  busy = false,
}) {
  const isSwitch = typeof checked === "boolean";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={ariaLabel}
      {...(isSwitch ? { role: "switch", "aria-checked": checked } : {})}
      aria-busy={busy || undefined}
      className={`hud-switch ${busy ? "is-busy" : ""}`}
    >
      <span className="hud-switch-label" aria-hidden="true">
        {label}
      </span>
      <span className="hud-switch-track" aria-hidden="true">
        {options.map((option, index) => (
          <span
            key={option}
            className={`hud-switch-cell ${index === activeIndex ? "is-active" : ""}`}
          >
            {option}
          </span>
        ))}
      </span>
    </button>
  );
}
