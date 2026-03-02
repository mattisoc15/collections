import Image from "next/image";
import Link from "next/link";
import Prova from "@/components/Prova";

export default function Home() { 
  return (
<>
<h1 className="bg-green-400 text-center">Tengo 39 Negros</h1>
<Link href={"contatti"} className="bg-amber-400 p-2 rounded-lg shadow-lg inline-block">
contatti
</Link>
<Prova></Prova>
</>
  );
}
