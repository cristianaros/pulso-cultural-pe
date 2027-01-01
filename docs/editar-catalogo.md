# Editar tickets, bolsas y precios de PULSO

## Tickets conmemorativos

Los tres botones de [SpecialTicketsClient.tsx](../src/components/sections/SpecialTicketsClient.tsx) muestran los frentes en el orden de `special.tickets` en [pulsoContent.ts](../src/data/pulsoContent.ts). Cada botón llama a `openTicket(index)` con el índice de la pieza seleccionada.

[PulsoProviders.tsx](../src/context/PulsoProviders.tsx) abre el frente elegido en la posición `index * 2` de `ticketViews`. En [PreviewDialog.tsx](../src/components/ui/PreviewDialog.tsx), tocar o pulsar la imagen ampliada alterna entre el frente y el reverso «GRACIAS» del mismo color. Las flechas, el teclado y el gesto de deslizar recorren las seis imágenes en parejas, primero rojo, luego azul y finalmente amarillo.

Para actualizar una imagen, reemplaza el PNG correspondiente en [public/assets/tickets](../public/assets/tickets). Los números 1, 2 y 3 corresponden a Retablo, Marinera y Llama. Cada diseño tiene un frente y un reverso, por ejemplo `1-front.png` y `1-back.png`. Conserva la transparencia y la proporción 60 × 126. Si cambian las dimensiones en píxeles, actualiza `width` y `height` en `asset` para el frente o en `backAsset` para el reverso dentro de `special.tickets`.

## Bolsas de papel

Las diez imágenes del ZIP están en [public/assets/paper-bags](../public/assets/paper-bags). Cada fila de la tabla corresponde a una tarjeta del filtro de bolsas.

| Diseño | Imagen principal | Botón «Ver de frente» |
| --- | --- | --- |
| Mujer | `1-perspective.jpg` | `1-front.jpg` |
| Colibrí | `2-perspective.jpg` | `2-front.jpg` |
| Marinera | `3-perspective.jpg` | `3-front.jpg` |
| Llama | `4-perspective.jpg` | `4-front.jpg` |
| Reverso común | `back-perspective.jpg` | `back-front.jpg` |

Para sustituir solo una vista, guarda el nuevo JPEG de 1024 × 1024 con el mismo nombre. Por ejemplo, `2紙袋(1).jpeg` corresponde a `2-perspective.jpg` y `2紙袋.jpeg` a `2-front.jpg`. Si cambias la extensión, el tamaño o la convención de nombres, ajusta `assets` y `alternateAsset` en `PAPER_BAGS` dentro de [pulsoContent.ts](../src/data/pulsoContent.ts). Las direcciones web empiezan por `/assets/` y omiten `public`.

## Precios

Edita [productPrices.ts](../src/data/productPrices.ts). En `categoryPrices`, cambia el texto entre comillas de la categoría correspondiente. Por ejemplo, `bag: "¥500",` mostraría ¥500 debajo del nombre de las bolsas y en su ampliación. El importe es ilustrativo.

Para dar un precio diferente a una sola pieza, añade una entrada en `designPrices` usando el identificador del producto. Por ejemplo, `"paper-bag-2": "¥600",` cambiaría solo el precio del colibrí. Una cadena vacía oculta el precio. Si eliminas la entrada de ese diseño, vuelve a aplicarse el precio general.

La clase `.product-price` en [globals.css](../src/app/globals.css) controla tamaño, color y separación. Comprueba el resultado en «Todos», en el filtro y al ampliar una imagen.
