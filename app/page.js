import Image from "next/image";
import Header from "@/components/Header";
import Upload from "@/components/Upload";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="bg-gray-200 gap-6 w-[70%] p-5 flex flex-col h-screen">
        <Header/>
         <Upload/>
        

      </div>
    </div>
  );
}
