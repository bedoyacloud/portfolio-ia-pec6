---
name: contenido-real
description: Sustituir los datos y las imágenes de ejemplo por los reales. Usar antes de publicar la web o enseñarla a clientes.
---

# Contenido real

## Qué hay que cambiar
| Dato de ejemplo | Dónde | Cambiar por |
| --- | --- | --- |
| `https://wa.me/34000000000` y `+34 000 000 000` | Todas las páginas (footer), Inicio (botón final) y Contacto | Número real de WhatsApp |
| `hola@carlosbedoya.dev` | Footer y Contacto | Email real |
| Enlaces `#` de LinkedIn y GitHub | Footer, Contacto y Caso ViLu | URL reales |
| Logotipo «app» en lugar de foto | `nosotros.html` (`.about__photo`) | Foto o logotipo con `<img>` |
| «código QR» | `contacto.html` (`.qr`) | Imagen del QR de la tarjeta |
| Degradados «captura del proyecto» | Inicio, Proyectos y Caso | Capturas reales |
| `og:image` relativa | `<head>` de cada página | URL completa cuando la web esté publicada |

## Cómo poner una imagen real
```html
<img src="images/vilu.webp" alt="Página de inicio de la tienda ViLu"
     width="800" height="500" loading="lazy">
```
- Formato `.webp`, nombre en minúsculas y sin espacios ni números.
- Siempre `alt`, `width`, `height` y `loading="lazy"` (excepto la imagen del hero, que se ve nada más entrar).

## Regla
No inventar datos: si todavía no hay dato real, se deja el de ejemplo y se apunta aquí.

## Estado (19 dic)
🔴 Pendiente: todos los datos de la tabla son de ejemplo.
