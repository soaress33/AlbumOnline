// Este componente roda no NAVEGADOR (por isso a primeira linha "use client").
'use client';
 
// Hook que avisa quando o formulário está enviando.
import { useFormStatus } from 'react-dom';
 
export function BotaoEnviar() {
  // status.pending é true enquanto a foto está sendo enviada.
  const status = useFormStatus();
 
  return (
    // Enquanto envia, o botão fica desativado e troca o texto.
    <button
      type="submit"
      disabled={status.pending}
      className="bg-green-700 text-white rounded-[10px] px-5 py-2.5 text-[15px] font-bold cursor-pointer self-start disabled:bg-slate-400 disabled:cursor-not-allowed"
    >
      {status.pending ? 'Enviando...' : 'Enviar foto'}
    </button>
  );
}
 