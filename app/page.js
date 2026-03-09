import Image from "next/image";
import Link from "next/link";
import Prova from "@/components/Prova";
import Iscrizione from "@/components/Iscrizione";
import Card from "@/components/Card";

export default function Home() { 
  return (
<>
<h1 className="bg-green-400 text-center">Tengo 39 Negros</h1>
<Link href={"contatti"} className="bg-amber-400 p-2 rounded-lg shadow-lg inline-block">
contatta per avere dei negros
</Link>
<Prova></Prova>
<Iscrizione></Iscrizione>
<div className="flex flex-wrap justify-evely gap-3">
  <Card></Card>
  <Card></Card>
  <Card></Card>
</div>
</>
  );
}
