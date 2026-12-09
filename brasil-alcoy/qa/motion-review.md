# Movimiento: auditoría y decisiones

Cómo se aplicó cada skill de movimiento e interacción del zip a la web del Restaurante Brasil.

## Inventario (animation-vocabulary: el nombre exacto de cada efecto)

| Qué se mueve | Nombre | Cuándo | Duración y curva | Propiedades |
|---|---|---|---|---|
| H1 del hero | *line rise / mask reveal* (las líneas suben desde su máscara) | una vez al cargar | 700 ms por línea, 80 ms entre líneas | transform, opacity |
| Texto, botón y teléfono del hero | *staggered fade-up* (aparecen subiendo, escalonados) | una vez al cargar | 520 ms, 60 ms entre elementos, 12 px | transform, opacity |
| «Brasil» en la franja | *settle* (asentado de escala 0,98 → 1) | una vez al cargar | 900 ms, salida suave | transform |
| La frase de #restaurante | *scroll-driven word highlight* (cada palabra se entinta al cruzar el centro de la pantalla) | al hacer scroll | 160 ms por palabra | color |
| Botones | *press / scale-on-press* (se hunden al pulsar) | al pulsar | 160 ms | transform |
| Dirección y enlaces | *underline draw* (el subrayado se dibuja con un barrido de izquierda a derecha) | al pasar el ratón | 250 ms cubic-bezier(.23,1,.32,1) | transform |
| Aviso de teléfono copiado | *toast slide-up* y *swipe-to-dismiss* con *rubber-banding* (sube desde abajo; se descarta arrastrándolo hacia abajo, y hacia arriba ofrece resistencia) | al pulsar «Reservar mesa» en ordenador | 400 ms al entrar; el arrastre sigue al puntero 1:1 | transform, opacity |

## animate: si debía animarse y cómo

- **Entrada del hero:** sí. Se ve una vez por visita y orienta: primero qué es, luego qué hacer.
- **Aviso:** sí. En ordenador un enlace `tel:` no hace nada visible; sin el aviso, el clic parece roto.
- **Frase entintada:** es el momento repartido por taste-skill y el gesto que define la dirección de la comanda.
- Todo lo demás, quieto: es un restaurante, no una app.

## choreograph: el orden de la entrada

- Protagonista: el h1. Secundarios: el texto, el botón y el teléfono. «Brasil» es la imagen del hero: nunca se oculta, solo se asienta.
- Una sola entrada por contenedor y un escalonado variable, sin pasos iguales. Nada bloquea el clic: el botón funciona desde que se ve.
- Con movimiento reducido no hay coreografía: todo aparece a la vez.

## gestures y ask-sonner: el aviso

- Sigue el modelo de Sonner: un solo aviso, abajo en el centro, `aria-live="polite"`, 4 s, se pausa al pasar el ratón y uno nuevo sustituye al anterior.
- Arrastre: sigue al puntero 1:1. Se descarta al pasar del 45 % de su altura o con un gesto rápido (más de 0,11 px/ms), en la misma dirección en la que entró. Hacia arriba ofrece resistencia (factor 0,2). Si no llega al umbral, vuelve rápido a su sitio.
- Usa transiciones CSS y no keyframes, así que se puede atrapar a medio camino.
- **Desviación:** pick-ui-library recomienda Sonner, pero Sonner necesita React. Cargar React solo para un aviso no compensa en una web estática, así que se ha escrito en vanilla siguiendo el contrato de Sonner.

## find-animation-opportunities

| Propuesta | Decisión |
|---|---|
| Fila de hoy en el horario que se ilumina al cargar | Rechazada: system.js ya la marca en peso 500; moverla no añade información |
| Precios que aparecen escalonados | Rechazada: taste-skill prohíbe las apariciones al hacer scroll y no aporta nada |
| Hover en las filas de la carta | Rechazada: las filas no son enlaces; un hover mentiría |
| Aviso al copiar el teléfono | **Aceptada** (ver arriba) |

## remove-animations

Revisado: nada salta con el teclado ni en acciones repetidas cientos de veces. No se ha quitado nada.

## animation-performance

- Todo lo que se mueve usa transform u opacity, salvo el color de la frase (un repintado barato, de una palabra cada vez).
- El subrayado de la dirección se animaba con `background-size`, lo que obliga a repintar. **Arreglado:** ahora es un pseudo-elemento con `transform: scaleX`.
- El arrastre del aviso escribe la variable `--drag` en el propio aviso, no en un padre, así que no dispara recálculos en cascada.

## review-animations: veredicto

| Antes | Después | Por qué |
|---|---|---|
| `background-size` en el subrayado | `transform: scaleX()` en `::after` | Solo propiedades que no obligan a repintar |
| Hover sin protección en el subrayado | `@media (hover: hover) and (pointer: fine)` | Evita el hover que se queda pegado en el móvil |
| Aviso sin variante de movimiento reducido | Solo opacidad en `prefers-reduced-motion` | Accesibilidad |

**Veredicto: aprobado.** No hay ease-in ni scale(0); los tiempos de UI están por debajo de 300 ms, salvo el aviso (excepción documentada de los toasts); todo es interrumpible y se respeta el movimiento reducido.

## improve-animations

No hay planes pendientes. Cuando lleguen fotos del restaurante, taste-skill reparte un momento de fotografía (*picture-develops* o *photo-chapters*): ese será el siguiente trabajo de movimiento.

## emil-design-eng y apple-design

- Pulsación de 0,985 en los botones, curvas fuertes de salida, transiciones con propiedades concretas (nunca `transition: all`).
- Interacción física en el aviso (seguir al dedo, resistencia, descarte por velocidad), interfaz contenida y movimiento reducido respetado.
- Tipografía: interletrado negativo en tamaños grandes (-0,045 em en «Brasil», -0,012 em en los titulares) y cifras tabulares en precios y horarios.
