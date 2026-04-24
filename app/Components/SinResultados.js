export default function SinResultados({ alResetear }) {
  return (
    <div className="text-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
      <h3 className="text-xl font-black text-slate-800 mb-2 uppercase">No hay resultados</h3>
      <p className="text-slate-500 mb-6">Prueba con otra combinación.</p>
      <button 
        onClick={alResetear} 
        className="text-red-600 font-black uppercase text-sm underline hover:text-slate-900 transition-colors"
      >
        Mostrar todos los Pokémon
      </button>
    </div>
  );
}