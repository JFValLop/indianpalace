// ============================================================================
//  Indian Palace — visor de propuestas de diseño
// ============================================================================
// Junta las cuatro propuestas en un solo sitio para poder compararlas.
//
// Regla de oro de este proyecto: los cuatro archivos de public/disenos NO SE
// TOCAN. Se sirven tal como salieron de la herramienta de diseño, byte por
// byte. El selector vive fuera de ellos, en un marco aparte, precisamente para
// no meter ni una etiqueta dentro de la propuesta: lo que se ve es lo que se
// diseñó, y lo que se apruebe será eso y no una versión adaptada.
//
// Cada propuesta se puede abrir también sola, sin la barra, con /d/<clave>.
// Es lo que conviene mandar cuando alguien quiere verla sin distracciones.

const express = require('express')
const path = require('path')
const fs = require('fs')

const app = express()
const PUBLICO = path.join(__dirname, 'public')
const DISENOS = path.join(PUBLICO, 'disenos')

// Las cuatro propuestas. El orden es el que se ve en la barra.
const PROPUESTAS = [
  { clave: 'op1', archivo: 'op1-hotel-boutique.html', titulo: 'Hotel Boutique & Spa' },
  { clave: 'op2', archivo: 'op2-agua.html', titulo: 'Agua' },
  { clave: 'op3', archivo: 'op3-reticula.html', titulo: 'Retícula' },
  { clave: 'op4', archivo: 'op4-cafe.html', titulo: 'Café' },
]

// Si falta un archivo conviene enterarse al arrancar, no cuando el cliente
// abra la propuesta y le salga la página en blanco.
for (const p of PROPUESTAS) {
  if (!fs.existsSync(path.join(DISENOS, p.archivo))) {
    console.error(`FALTA el diseño ${p.clave}: public/disenos/${p.archivo}`)
  }
}

app.get('/api/disenos', (_req, res) => res.json({ propuestas: PROPUESTAS }))

// Una propuesta sola, a pantalla completa y sin barra.
app.get('/d/:clave', (req, res, next) => {
  const p = PROPUESTAS.find((x) => x.clave === req.params.clave)
  if (!p) return next()
  res.sendFile(path.join(DISENOS, p.archivo))
})

// Los archivos se sirven tal cual. Sin caché mientras se está revisando: en
// una presentación, ver la versión de ayer por un caché es peor que esperar
// dos segundos más.
app.use(express.static(PUBLICO, { etag: true, maxAge: 0 }))

// Cualquier otra ruta (/op2, un enlace compartido) abre el visor: el selector
// lee la dirección y arranca en esa propuesta.
app.get('*', (_req, res) => res.sendFile(path.join(PUBLICO, 'index.html')))

// Hostinger asigna el puerto por variable de entorno; en local cae en 3000.
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Indian Palace — visor de propuestas en http://localhost:${PORT}`)
})
