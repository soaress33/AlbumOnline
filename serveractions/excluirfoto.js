// Server Action: roda no SERVIDOR.
'use server';
 
// del: apaga um arquivo do Vercel Blob.
import { del } from '@vercel/blob';
 
// revalidatePath: manda a página se atualizar depois de excluir.
import { revalidatePath } from 'next/cache';
 
// prisma: o nosso acesso ao banco de dados.
import { prisma } from '../lib/db';
 
// Função chamada quando o usuário clica em "Excluir" em uma foto.
export async function excluirFoto(formData) {
  // Pega os dados escondidos no formulário da foto.
  // Number(...) porque tudo que vem do formulário chega como texto.
  const id = Number(formData.get('id'));
  const url = formData.get('url');
 
  // 1) Apaga o arquivo do Vercel Blob (usando o endereço dele).
  await del(url);
 
  // 2) Apaga a linha correspondente no banco de dados.
  await prisma.foto.delete({
    where: { id: id },
  });
 
  // 3) Atualiza a página para a foto sumir da galeria.
  revalidatePath('/');
}
 