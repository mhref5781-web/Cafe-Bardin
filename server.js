// Servidor Express para Café Bardín (sirve index.html, el vídeo hero.mp4 y las fotografías)
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Sirve los archivos estáticos de la raíz del proyecto (index.html, hero.mp4, fotos, etc.)
app.use(express.static(__dirname));

// Redirige cualquier ruta desconocida a index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor de Café Bardín escuchando en el puerto ${PORT}`);
});