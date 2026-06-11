// Este componente roda no navegador (por isso a primeira linha "use client").
'use client';
 
// useState: guarda a prévia da imagem (a única coisa que muda na tela).
import { useState } from 'react';
 
export function AreaUpload() {
  // Endereço temporário da prévia (vazio = nenhuma imagem escolhida ainda).
  const [previa, setPrevia] = useState('');
 
  // Roda quando o usuário escolhe uma imagem.
  function aoEscolher(evento) {
    // Pega a imagem que o usuário escolheu.
    const arquivo = evento.target.files[0];
 
    // Se escolheu mesmo, cria um endereço temporário só para a prévia.
    if (arquivo) {
      setPrevia(URL.createObjectURL(arquivo));
    }
  }
 
  return (
    // O <label> faz a caixa inteira virar clicável (truque simples do HTML).
    <label className="flex flex-col items-center justify-center min-h-[140px] min-w-[270px] md:w-[70%]  border-2 border-dashed border-slate-300 rounded-[14px] bg-slate-50 p-5 text-center cursor-pointer hover:border-green-700 hover:bg-green-50">
      {/* Input de arquivo escondido. O name="imagem" é usado no servidor. */}
      <input
        type="file"
        name="imagem"
        accept="image/*"
        onChange={aoEscolher}
        className="hidden"
      />
 
      {previa ? (
        // Se já escolheu, mostra a prévia na tela.
        <img
          src={previa}
          alt="Prévia da imagem"
          className="max-h-[240px] max-w-full rounded-[10px] object-cover"
        />
      ) : (
        // Se ainda não escolheu, mostra o convite.
        <span className="font-bold text-slate-700">Clique para escolher uma imagem</span>
      )}
    </label>
  );
}