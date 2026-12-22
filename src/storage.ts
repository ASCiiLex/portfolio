// localStorage puede fallar (modo privado, cookies bloqueadas): sin preferencia guardada, se sigue.
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Preferencia solo para esta visita.
  }
}
