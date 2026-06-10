'use server';

//Função que envia arquivos para o Blob
import { put } from '@vercel/blob';
//Função que manda a página se atualizar
import { revalidatePath } from 'next/cache';

//rRecebe os dados do formulario (formdata)
export async function uploadImagem(formdata){
    const arquivo = formData.get('imagem');

    const blob = await put(arquivo.name, arquivo,{
        access: 'public',
        addRandomSuffix: true,
    });

    revalidatePath('/');
    return blob.url;
}