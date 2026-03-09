import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-red-600 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <a href="#" className="text-white text-2xl font-bold">gay</a>
        <ul className="flex space-x-6">
          <Link href={"/"} className="text-white hover:text-gray-200">Home</Link>
          <Link href={"contatti"} className="text-white hover:text-gray-200">Quiz</Link>
          <Link href={"contatti"} className="text-white hover:text-gray-200">Contatti</Link>
        </ul>
      </div>
    </nav>
  );
}