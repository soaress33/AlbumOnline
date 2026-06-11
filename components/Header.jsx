"use client";

export default function Header(){
    return(
        <div
        className="bg-green-800 
          w-[99%]
            md:w-[70%]
            h-20
            p-2
        md:h-35
        rounded-2xl 
        justify-center
        items-center
        flex 
             "
        >
            <div className="flex flex-col items-center">
                <h1 className="font-semibold md:text-4xl text-xl">Álbum da Copa</h1>
                <p className="text-xs text-center md:text-2xl">Compartilhe os melhores momentos dos jogadores na Copa!!!</p>
            </div>

        </div>
    )
}