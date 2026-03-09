export default function Card() {
  return (
    <>
      <div className="border border-[#B4C1C6] rounded-2xl w-100 md:w-150 mx-auto flex-col md:flex-row ">
        <div>
          <img
            src="images/neri.jpg"
            alt=""
            className="object-fill rounded-xl h-80 md:rounded-l-xl md:rounded-r-none transform hover:scale-105 hover:rounded-xl duration-200"
          />
        </div>
        <div className="p-4">
          <h2 className="text-2xl font-bold">prova</h2>
          <p>ciao a tutti, prova tengo 139 negros</p>
        </div>
      </div>
    </>
  );
}
