// Server Action: roda no SERVIDOR.
'use server';
 
// put: envia o arquivo para o Vercel Blob.
import { put } from '@vercel/blob';
 
// revalidatePath: manda a página se atualizar depois do envio.
import { revalidatePath } from 'next/cache';
 
// prisma: o nosso acesso ao banco de dados.
import { prisma } from '../lib/db';
 
// redimensionar: função auxiliar que padroniza a imagem (no arquivo ao lado).
import { redimensionar } from './redimensionar';
 
// Função chamada quando o formulário de upload é enviado.
export async function enviarFoto(formData) {
  // 1) Pega o que o usuário digitou e o arquivo que ele escolheu.
  const titulo = formData.get('titulo');
  const arquivo = formData.get('imagem');
 
  // 2) Confere se realmente veio uma imagem.
  if (!arquivo || arquivo.size === 0) {
    throw new Error('Escolha uma imagem antes de enviar.');
  }
 
  // 3) Confere o tamanho: precisa ter menos de 4,5 MB.
  //    (4,5 MB em bytes = 4.5 x 1024 x 1024)
  const TAMANHO_MAXIMO = 4.5 * 1024 * 1024;
  if (arquivo.size > TAMANHO_MAXIMO) {
    const message =
      'A imagem excede o limite de 4,5 MB. Tente escolher uma foto menor ou reduza a qualidade dela.';
    return message;
  }
 
  // 4) Padroniza a imagem (função auxiliar em redimensionar.js).
  const imagemPng = await redimensionar(arquivo);
 
  // 5) Envia a imagem já padronizada para o Vercel Blob.
  const blob = await put('foto.png', imagemPng, {
    access: 'public',         // qualquer pessoa pode ver
    addRandomSuffix: true,    // nome único, não repete arquivos
    contentType: 'image/png', // avisa que é uma imagem PNG
  });
 
  // 6) Salva o título e o endereço (URL) da imagem no banco de dados.
  await prisma.foto.create({
    data: {
      titulo: titulo,
      url: blob.url,
    },
  });
 
  // 7) Atualiza a página inicial para mostrar a nova foto na galeria.
  revalidatePath('/');
}
 