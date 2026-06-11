// sharp: mexe na imagem (girar, mudar o tamanho, converter para PNG).
import sharp from 'sharp';

// Recebe o arquivo escolhido e devolve os bytes da imagem já em PNG.
export async function redimensionar(arquivo) {
  // Pega os bytes da imagem enviada.
  const bytes = await arquivo.arrayBuffer();

  // Padroniza a imagem com o sharp:
  const imagemPng = await sharp(Buffer.from(bytes))
    .rotate() // corrige a orientação (fotos tiradas no celular)
    .resize(800, 800, {
      fit: 'contain', // a imagem cabe inteira, sem cortar nada
      background: { r: 255, g: 255, b: 255, alpha: 1 }, // sobra fica branca
    })
    .png() // converte para PNG
    .toBuffer(); // gera os bytes finais

  // Devolve a imagem pronta para enviar ao Blob.
  return imagemPng;
}