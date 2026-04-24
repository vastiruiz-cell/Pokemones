export default function TarjetaPokemon({ pokemon }) {
  return (
    <div className="bg-white p-8 rounded-[40px] border-2 border-slate-100 text-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all group">
      <img 
        src={pokemon.sprites.other['official-artwork'].front_default} 
        className="w-40 h-40 mx-auto drop-shadow-2xl group-hover:scale-110 transition-transform"
        alt={pokemon.name}
      />
      <h2 className="text-2xl font-black capitalize mt-4 text-slate-800">{pokemon.name}</h2>
      <div className="flex justify-center gap-3 mt-4">
        <span className="px-3 py-1 rounded-full text-[10px] font-black bg-slate-100 text-slate-500 uppercase italic">
          {pokemon.color}
        </span>
        <span className={`px-3 py-1 rounded-full text-[10px] font-black text-white uppercase ${pokemon.genero === 'female' ? 'bg-pink-500' : 'bg-blue-500'}`}>
          {pokemon.genero === 'female' ? 'Hembra' : 'Macho'}
        </span>
      </div>
    </div>
  );
}