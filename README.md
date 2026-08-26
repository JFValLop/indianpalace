# Indian Palace — visor de propuestas

Las cuatro propuestas de diseño en un solo sitio, para poder compararlas y
enseñárselas al cliente sin mandar cuatro archivos sueltos por correo.

| # | Propuesta | Enlace | Archivo |
|---|---|---|---|
| 1 | Hotel Boutique & Spa | `/op1` | `public/disenos/op1-hotel-boutique.html` |
| 2 | Agua | `/op2` | `public/disenos/op2-agua.html` |
| 3 | Retícula | `/op3` | `public/disenos/op3-reticula.html` |
| 4 | Café | `/op4` | `public/disenos/op4-cafe.html` |

Las cuatro comparten fotografía y marca; lo que cambia en cada una es el
**encabezado**: navegación horizontal completa (1), navegación de restaurante
con cenefa (2), mínima con menú lateral (3) y marco dorado con navegación
vertical a la derecha (4).

## La regla de este repositorio

**Los cuatro archivos de `public/disenos` no se tocan.** Se sirven tal como
salieron de la herramienta de diseño, byte por byte. El selector vive fuera de
ellos, en un marco aparte, para no meter ni una etiqueta dentro de la
propuesta: lo que se ve es lo que se diseñó, y lo que se apruebe será eso y no
una versión adaptada.

Si hay que cambiar un diseño, se cambia en la herramienta y se reemplaza el
archivo completo.

## Cómo se usa

- `/` abre el visor en la primera propuesta.
- `/op1` … `/op4` abren el visor directamente en esa propuesta. Es el enlace
  que conviene compartir.
- `/d/op1` … `/d/op4` abren **solo la propuesta**, sin la barra del visor.
  Es lo que conviene mandar cuando alguien quiere verla sin nada encima.

Atajos: `1`–`4` saltan de propuesta, `←` `→` las recorren y `H` esconde la
barra para ver el diseño limpio.

## Correr en local

```bash
npm install
npm start
```

Queda en <http://localhost:3000>.

## Desplegar en Hostinger (Node)

- **Archivo de entrada:** `server.js`
- **Comando de arranque:** `npm start`
- **Node:** 18 o superior
- El puerto lo asigna Hostinger por la variable `PORT`; el servidor ya la lee.
- No hace falta ninguna variable de entorno más.

> Ojo con dos cosas conocidas de Hostinger: guardar la pantalla de configuración
> de Node borra las variables de entorno que hubiera, y si el sitio tiene el CDN
> activado conviene apagarlo — estos archivos pesan varios MB y el CDN suele
> cortarlos por tiempo de espera.

## Por qué los archivos pesan tanto

Cada propuesta trae **sus imágenes y tipografías dentro** del propio HTML, en
base64: entre 4 y 7 MB por archivo. Por eso son autocontenidas y se pueden
abrir sin conexión, y por eso el visor enseña un aviso de carga los primeros
segundos: el navegador tiene que descomprimirlas antes de dibujar nada.

## Pendiente conocido

Las propuestas **no están adaptadas a pantalla de teléfono**: en 390 px de
ancho el encabezado se corta. Se comprueba abriendo `/d/op3` en un teléfono,
sin el visor de por medio, así que es del diseño y no de este repositorio.
