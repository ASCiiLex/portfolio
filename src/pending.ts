// Las marcas «[pendiente…]» y «[pending…]» se quedan en el contenido y no se pintan:
// el texto que las rodea sí sale, y el dato reaparece en cuanto se rellena.
const PENDING = /\s*\[(?:pendiente|pending)[^\]]*\]/gi

export const filled = (text?: string) => (text ?? '').replace(PENDING, '').trim()
