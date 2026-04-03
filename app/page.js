export default async function Home(){

  const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon');
  const datos = await respuesta.json();

 return (
    <main className="bg-slate-900 min-h-screen p-10 text-white"> 
      
      <h1 className="text-4xl font-bold text-center text-yellow-400 mb-10">
        Lista de Pokémones
      </h1>

      <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
        
        {datos.results.map((pokemon) => (
          // 4. Al <li> lo convertimos en una "tarjeta" (Card)
          <li 
            key={pokemon.name} 
            className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 text-center capitalize hover:bg-slate-700 transition-colors"
          >
            {pokemon.name}
          </li>
        ))}

      </ul>
    </main>
  );
}