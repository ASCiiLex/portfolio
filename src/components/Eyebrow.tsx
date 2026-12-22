// Etiqueta mono numerada de cada sección: «01 · Proyectos».
export function Eyebrow({ n, children }: { n: number; children: string }) {
  return (
    <p className="eyebrow">
      {String(n).padStart(2, '0')} · {children}
    </p>
  )
}
