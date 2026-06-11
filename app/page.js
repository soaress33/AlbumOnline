import Image from "next/image";
import Header from "@/components/Header";
import { AreaUpload } from "@/components/Upload";
import { enviarFoto } from "@/serveractions/enviarFoto";
import { BotaoEnviar } from "@/components/button";
import { prisma } from "@/lib/db";
import { Fahkwang } from "next/font/google";
import { excluirFoto } from "@/serveractions/excluirfoto";

export default async function Home() {

  const fotos = await prisma.foto.findMany({
    orderBy: { criadoEm: 'desc' },
  });

  console.log(fotos);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="bg-gray-200 items-center flex gap-6 w-[100%] p-5 flex flex-col ">
        <Header/>
        
        <section className="">
          <form action={enviarFoto} className="flex flex-col gap-3.5">
            <AreaUpload/>
            <input
            name= "titulo"
            type="text"
            required
            placeholder="digite um titulo"
            className="bg-white"
            />
                        < BotaoEnviar/>
          </form>
         </section>
        


 {/* SEÇÃO 2: mostrar todas as fotos enviadas */}
      <section>
        <h2 className="text-xl font-bold mb-3.5 text-slate-200">Galeria de fotos</h2>
 
        {/* Se não houver nenhuma foto, mostramos um aviso. */}
        {fotos.length === 0 ? (
          <p className="text-slate-200 py-4">Nenhuma foto ainda. Envie a primeira!</p>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
            {/* Para cada foto do banco, criamos um cartão. */}
            {fotos.map(function (foto) {
              return (
                <div
                  className="bg-white border border-slate-200 rounded-[14px] overflow-hidden"
                  key={foto.id}
                >
                  <Image
                    src={foto.url}
                    alt={foto.titulo}
                    width={300}
                    height={300}
                    className="w-full h-auto block"
                  />
                  <p className="px-3 py-2.5 font-bold">{foto.titulo}</p>
 
                  {/* Formulário só para excluir ESTA foto.
                      Os campos escondidos mandam o id e a url. */}
                  <form action={excluirFoto} className="mx-3 mb-3">
                    <input type="hidden" name="id" value={foto.id} />
                    <input type="hidden" name="url" value={foto.url} />
                    <button
                      type="submit"
                      className="w-full bg-red-100 text-red-700 border border-red-200 rounded-lg px-2.5 py-2 text-[13px] font-bold cursor-pointer hover:bg-red-200"
                    >
                      Excluir
                    </button>
                  </form>
                </div>
              );
            })}
          </div>
        )}
      </section>
 


      </div>
    </div>
  );
}
