// Genera public/og.jpg: la imagen que se ve al compartir el link por WhatsApp, Instagram, etc.
// Fondo azul noche con el logo crema a la izquierda y la foto principal del hero a la derecha.
// Correr de nuevo si cambia el logo o la foto:  node scripts/generar-og.mjs
import sharp from 'sharp';

const ANCHO = 1200;
const ALTO = 630;
const NOCHE = '#1a2535';
const ANCHO_FOTO = 470;

const foto = await sharp('src/assets/hero/luli.jpg')
  .resize(ANCHO_FOTO, ALTO, { fit: 'cover', position: 'attention' })
  .toBuffer();

const logo = await sharp('src/assets/marca/logo-crema.png')
  .resize({ height: 380 })
  .toBuffer();
const { width: anchoLogo = 0, height: altoLogo = 0 } = await sharp(logo).metadata();

await sharp({ create: { width: ANCHO, height: ALTO, channels: 3, background: NOCHE } })
  .composite([
    { input: logo, left: Math.round((ANCHO - ANCHO_FOTO - anchoLogo) / 2), top: Math.round((ALTO - altoLogo) / 2) },
    { input: foto, left: ANCHO - ANCHO_FOTO, top: 0 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og.jpg');

console.log('public/og.jpg listo');
