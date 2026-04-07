"use client";
import { useState, useEffect } from 'react';

export default function Home() {
  const [pokemonesOriginales, setPokemonesOriginales] = useState([]);
  const [pokemonesFiltrados, setPokemonesFiltrados] = useState([]);
  const [colorElegido, setColorElegido] = useState("");
  const [generoElegido, setGeneroElegido] = useState("");

  useEffect(() => {
    async function cargarTodo() {

      const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
      const lista = await res.json();

      const completos = await Promise.all(
        lista.results.map(async (p) => {
          const detRes = await fetch(p.url);
          const detalle = await detRes.json();
          
          //fetch para sacar el color
          const specRes = await fetch(detalle.species.url);
          const especie = await specRes.json();

          // fetch para sacar el genero
          const genero = especie.gender_rate === -1 ? "sin género" : especie.gender_rate > 0 ? "female" : "male";

          return {
            ...detalle,
            color: especie.color.name,
            genero: genero
          };
        })
      );
      setPokemonesOriginales(completos);
      setPokemonesFiltrados(completos);
    }
    cargarTodo();
  }, []);

  //logica para el boton
  const aplicarFiltros = () => {
    let filtrados = pokemonesOriginales;

    if (colorElegido !== "") {
      filtrados = filtrados.filter(p => p.color === colorElegido);
    }

    if (generoElegido !== "") {
      filtrados = filtrados.filter(p => p.genero === generoElegido);
    }

    setPokemonesFiltrados(filtrados);
  };

  return (
    <main className="scroll-smooth bg-white min-h-screen">
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <img src="https://images3.alphacoders.com/596/thumb-1920-59677.jpg" className="absolute inset-0 w-full h-full object-cover z-0 opacity-80" alt="Fondo" />
        <h1 className="relative z-10 text-8xl font-black text-white uppercase [text-shadow:4px_4px_0px_rgba(0,0,0,1)]">POKÉMON</h1>
      </section>

      <section id="lista" className="p-10 md:p-20">
        <div className="max-w-6xl mx-auto mb-10 p-8 bg-slate-100 rounded-[40px] flex flex-wrap gap-6 items-end justify-center shadow-xl border border-slate-200">
          
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-500 uppercase ml-2">Filtrar por Color</label>
            <select onChange={(e) => setColorElegido(e.target.value)} className="bg-white border-2 border-slate-200 py-3 px-5 rounded-2xl text-sm font-bold outline-none focus:border-red-500 transition-all w-52">
              <option value="">Cualquier Color</option>
              <option value="green">Verde</option>
              <option value="red">Rojo</option>
              <option value="blue">Azul</option>
              <option value="yellow">Amarillo</option>
              <option value="brown">Café</option>
              <option value="purple">Morado</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-500 uppercase ml-2">Filtrar por Sexo</label>
            <select onChange={(e) => setGeneroElegido(e.target.value)} className="bg-white border-2 border-slate-200 py-3 px-5 rounded-2xl text-sm font-bold outline-none focus:border-red-500 transition-all w-52">
              <option value="">Ambos Sexos</option>
              <option value="male">Mach</option>
              <option value="female">Hembra</option>
            </select>
          </div>

          <button onClick={aplicarFiltros}className="bg-red-600 hover:bg-slate-900 text-white px-10 py-3.5 rounded-2xl text-xs font-black shadow-lg transition-all active:scale-95 uppercase tracking-widest">
            Aplicar Filtros
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {pokemonesFiltrados.map((pokemon) => (
            <div key={pokemon.id} className="bg-white p-8 rounded-[40px] border-2 border-slate-100 text-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all group">
              <img src={pokemon.sprites.other['official-artwork'].front_default} className="w-40 h-40 mx-auto drop-shadow-2<xl group-hover:scale-110 transition-transform"/>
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
          ))}
        </div>
      </section>
    </main>
  );
}