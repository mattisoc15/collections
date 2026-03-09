export default function Iscrizione() {
  return (
    <>
      {/*Backgraund Container*/}
      <div className="flex items-center justify-center h-screen bg-zinc-700">
        {/*Card*/}
        <div className="bg-zinc-800 p-2 mx-6 rounded-2xl">
          {/*Flex Container*/}
          <div className="flex flex-col md:flex-row roundedl-xl">
            {/*Image*/}
            <img
              src="images/neri.jpg"
              alt=""
              className="object-fill rounded-xl h-80 md:rounded-l-xl md:rounded-r-none transform hover:scale-105 hover:rounded-xl duration-200"
            />
            {/*Content*/}
            <div className="p-6 md:p-12">
              <h2 className="font-serif text-xl font-medium text-center text-white md:text-left">
                vendita negros 2,5$
              </h2>
              <p className="md:max-w-xs my-4 txt-xs leading-5 tracking-wide text-center text-white md:text-left">
                iscrivite per avere un negros in più
              </p>
              <div className="flex flex-col mt-5 space-y-4 md:flex-row md:space-y-0">
                <input
                  type="text"
                  placeholder="enter email adress"
                  className="p-2 px-4 text-center text-white bg-zinc-800 border-zinc-600 placeholder:text-center md:text-left focus:outline-none"
                />
                <button className="px-5 py-3 rounded-md text-zinc-800 bg-lime-500 hover:bg-lime-700 hover:text-white duration-500">
                  subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
