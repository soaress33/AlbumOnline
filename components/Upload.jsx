import Button from "./button";

export default function Upload() {
    return (
        <div
            className="bg-white
             w-full
             p-5 
             rounded-2xl 
             gap-5 flex 
             flex-col"
        >


            <div className="text-black  text-xl font-bold">
                <h1 >Enviar nova foto</h1>
            </div>

            <div className=" border-2  justify-center h-50 hover:bg-green-100 items-center flex  border-dashed border-gray-400">
                
                <div className="flex flex-col justify-center items-center gap-2">
                    <input
                        type="file"
                        placeholder="dasdasdams"
                        className=" rounded-full bg-green-700 border-2 h-10 w-10">
                    </input>
                    <h1 className="text-black font-semibold text-xl">Clique para escolher a imagem</h1>
                    <p className="text-gray-400">PNG, jPG ou WEBP</p>

                </div>
            </div>

            <div className="itemes-center w-full  flex justify-between">
                <input
                    placeholder="Ex: Gol do titulo! "
                    className="w-150 h-15 rounded-2xl p-2 text-gray-400 border-2 border-gray-400">
                </input>

                <Button
                    textoBotao={'Enviar Imagem'}
                />
            </div>


        </div>
    )
}