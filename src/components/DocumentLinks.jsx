/**
 * Enlaces para abrir y descargar un documento.
 * Solo se muestran las acciones con etiqueta. Si falta su URL, se ve atenuada.
 *
 * @param {object} props
 * @param {string} [props.view] URL para abrir en una ventana nueva.
 * @param {string} [props.viewLabel] Texto del enlace de abrir.
 * @param {string} [props.download] URL para descargar.
 * @param {string} [props.downloadLabel] Texto del enlace de descargar.
 * @param {string} [props.downloadName] Nombre con el que se guarda el archivo.
 * @param {string} [props.pendingLabel] Texto cuando el archivo aún no existe.
 * @example
 * <DocumentLinks view="/documents/a.svg" viewLabel="Ver" download="/documents/a.pdf" downloadLabel="Descargar" downloadName="a.pdf" pendingLabel="pendiente" />
 */
export default function DocumentLinks({
  view,
  viewLabel,
  download,
  downloadLabel,
  downloadName,
  pendingLabel = "",
}) {
  const actions = [
    { key: "view", url: view, label: viewLabel, isDownload: false },
    { key: "download", url: download, label: downloadLabel, isDownload: true },
  ];
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 xl:text-sm md:text-sm">
      {actions
        .filter(({ label }) => label)
        .map(({ key, url, label, isDownload }) =>
          url ? (
            <a
              key={key}
              href={url}
              {...(isDownload
                ? { download: downloadName || true }
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="underline w-fit"
            >
              {label}
            </a>
          ) : (
            <span key={key} className="w-fit opacity-50">
              {pendingLabel ? `${label} (${pendingLabel})` : label}
            </span>
          ),
        )}
    </div>
  );
}
