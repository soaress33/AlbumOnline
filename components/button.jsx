export default function Button({
    textoBotao,
}){
    return(
        <button
        className="w-50 h-15 font-semibold transition-transform hover:scale-110 rounded-2xl text-center bg-green-700 "
        >
            {textoBotao}
        </button>
    )
}