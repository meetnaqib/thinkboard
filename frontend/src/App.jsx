
function App() {
  return (
    <>
      <div className="bg-indigo-100 h-screen w-screen">
          <nav className="bg-indigo-300 block-12 flex items-center justify-around flex-wrap">
            <div>
              <h1 className="font-sans font-normal text-[16px] text-gray-900">Cluely</h1>
            </div>
            <div className="">
              <ul className="flex gap-4 grow-2">
                <li className="font-sans font-normal text-[16px] text-gray-900 ">Home</li>
                <li className="font-sans font-normal text-[16px] text-gray-900 ">Resources</li>
                <li className="font-sans font-normal text-[16px] text-gray-900 ">Products</li>
              </ul >
            </div>
            <div className="flex gap-2">
              <button className="font-sans font-normal text-[16px] bg-blue-00 text-gray-900  rounded-xl pl-2 pr-2 pt-0.5 pb-0.5">Register</button>
              <button className="font-sans font-normal text-[16px] bg-indigo-400 text-gray-900 rounded-xl pl-2 pr-2 pt-0.5 pb-0.5">Login</button>
            </div>
          </nav>
          <main>

          </main>
          <footer></footer>
      </div>
    </>
  );
}

export default App;
