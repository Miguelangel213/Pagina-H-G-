# H & G

Abre index.html en un navegador. No requiere instalación ni compilación.

## Antes de publicar

- Confirma el WhatsApp con el negocio. Cambia la primera línea de main.js para actualizar todos los enlaces y el número visible.
- Confirma la ciudad y los municipios atendidos antes de añadirlos al título y la descripción de index.html.
- Ajusta og:image en index.html al dominio final. La dirección provisional asume GitHub Pages bajo Miguelangel213/Pagina-H-G-/.
- Para GitHub Pages, sirve la raíz del proyecto. En Netlify, usa la raíz como directorio de publicación y deja vacío el comando de compilación.
- El formulario abre WhatsApp con el texto preparado. El visitante decide si envía el mensaje.

## Incorporar obras

Guarda fotos autorizadas en img/ con nombres sin espacios, preferiblemente WebP. Sustituye la lista vacía en proyectos.js por una lista como esta, usando archivos que hayas añadido.

```js
const proyectos = [
  {
    servicio: "Pintura",
    titulo: "Sala",
    descripcion: "Preparación y pintura de los muros.",
    foto: "img/sala-final.webp",
    antes: "img/sala-inicial.webp"
  }
];
```

Omite la propiedad antes si solo tienes la foto final. Separa las fichas con comas. Usa Pintura, Drywall o Estucos para agrupar los filtros. Guarda y recarga. Al añadir la primera obra desaparecen las referencias de la galería. 
## Navegación

Usa la rueda, un deslizamiento vertical, las flechas del teclado o los botones inferiores. En móvil, desliza la galería horizontalmente. La opción de movimiento reducido del sistema elimina las animaciones.

## Recursos

La portada usa latas generadas con IA para ilustrar los servicios. Las fuentes Inter e Inter Tight se distribuyen con sus licencias OFL. Las fotografías de ejemplo proceden de Unsplash.

- [Interior](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c)
- [Sala](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0)
- [Escalera](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d)

El archivo HG-Interactivo.html es una instantánea autónoma. Para editar y publicar utiliza los archivos de este proyecto.

## Vista previa en Visual Studio Code

Abre la carpeta del proyecto. En **Terminal → Ejecutar tarea**, elige **H & G · Vista previa local**. Necesitas Python 3 para esta tarea. Abre [la vista previa](http://127.0.0.1:5517/) y recarga el navegador después de guardar los cambios. Para detener el servidor, pulsa Ctrl+C en esa terminal.
