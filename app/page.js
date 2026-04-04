export default async function Home(){

  const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon');
  const datos = await respuesta.json();

 return (
   <main className="scroll-smooth">
<section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
  <img src="https://images3.alphacoders.com/596/thumb-1920-59677.jpg" className="absolute inset-0 w-full h-full object-cover z-0" />

  <h1 className="relative z-10 text-8xl md:text-[10rem] font-black text-white leading-none uppercase tracking-tighter [text-shadow:4px_4px_0px_rgba(0,0,0,1),_8px_8px_0px_rgba(0,0,0,0.8)] mb-10 text-center">
    POKÉMON
  </h1>

  <a href="#lista" className="relative z-10 bg-white text-black px-12 py-4 rounded-full font-black text-lg hover:bg-yellow-400 transition-all shadow-[4px_4px_0px_rgba(0,0,0,1)]">
    VER POKÉMONES
  </a>
</section>

  {/* Segunda seccion */}
        <section id="lista" className="relative min-h-screen p-20 bg-white">
 <nav className="relative bg-gray-800">
  <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
    <div className="relative flex h-16 items-center justify-between">
      <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
        <button type="button" command="--toggle" commandfor="mobile-menu" className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
          <span className="absolute -inset-0.5"></span>
          <span className="sr-only">Open main menu</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6 in-aria-expanded:hidden">
            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6 not-in-aria-expanded:hidden">
            <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
        <div className="flex shrink-0 items-center">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Pokebola-pokeball-png-0.png/960px-Pokebola-pokeball-png-0.png" alt="Your Company" className="h-8 w-auto" />
        </div>
        <div className="hidden sm:ml-6 sm:block">
          <div className="flex space-x-4">
            <a href="#" aria-current="page" className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white">Dashboard</a>
            <a href="#" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Team</a>
            <a href="#" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Projects</a>
            <a href="#" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Calendar</a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <el-disclosure id="mobile-menu" hidden className="block sm:hidden">
    <div className="space-y-1 px-2 pt-2 pb-3">
      <a href="#" aria-current="page" className="block rounded-md bg-gray-900 px-3 py-2 text-base font-medium text-white">Dashboard</a>
      <a href="#" className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Team</a>
      <a href="#" className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Projects</a>
      <a href="#" className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white">Calendar</a>
    </div>
  </el-disclosure>
</nav>

       <div className="relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {datos.results.map((pokemon, index) => (
              <div key={pokemon.name} className="bg-slate-50 p-6 rounded-[30px] border border-slate-200 text-center hover:scale-105 hover:shadow-2xl transition-all duration-300">
                
                <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${index + 1}.png`} alt={pokemon.name} className="mx-auto w-32 h-32 mb-4 drop-shadow-md"/>
                <p className="text-black font-black capitalize text-xl">{pokemon.name}</p>
                <span className="text-slate-400 font-mono text-sm block mt-2">
                  #{String(index + 1).padStart(3, '0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}