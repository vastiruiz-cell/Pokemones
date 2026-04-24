"use client";
import { useState, useEffect } from 'react';
import TarjetaPokemon from './Components/TarjetaPokemon';
import Loading from './Components/Loading';
import SinResultados from './Components/SinResultados';

export default function Home() {
  const [todosLosPokemones, setTodosLosPokemones] = useState([]);
  const [pokemonesFiltrados, setPokemonesFiltrados] = useState([]);
  const [colorElegido, setColorElegido] = useState("");
  const [generoElegido, setGeneroElegido] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarTodo() {
      try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
        const lista = await res.json();
        const completos = await Promise.all(
          lista.results.map(async (p) => {
            const detRes = await fetch(p.url);
            const detalle = await detRes.json();
            const specRes = await fetch(detalle.species.url);
            const especie = await specRes.json();
            const genero = especie.gender_rate === -1 ? "sin género" : especie.gender_rate > 0 ? "female" : "male";
            return { ...detalle, color: especie.color.name, genero };
          })
        );
        setTodosLosPokemones(completos);
        setPokemonesFiltrados(completos);
      } finally {
        setCargando(false);
      }
    }
    cargarTodo();
  }, []);

  const aplicarFiltros = () => {
    let filtrados = todosLosPokemones;
    if (colorElegido !== "") filtrados = filtrados.filter(p => p.color === colorElegido);
    if (generoElegido !== "") filtrados = filtrados.filter(p => p.genero === generoElegido);
    setPokemonesFiltrados(filtrados);
  };

  return (
    <main className="scroll-smooth bg-white min-h-screen">
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <img src="https://images3.alphacoders.com/596/thumb-1920-59677.jpg" className="absolute inset-0 w-full h-full object-cover z-0 brightness-[0.4]" alt="Fondo" />
        <h1 className="relative z-10 text-7xl md:text-[9rem] font-black text-white uppercase tracking-tighter [text-shadow:8px_8px_0px_rgba(0,0,0,1)] mb-10 text-center">POKÉMON</h1>
        <a href="#lista" className="relative z-10 bg-white text-black px-12 py-4 rounded-full font-black text-lg hover:bg-yellow-400 hover:scale-110 transition-all shadow-[4px_4px_0px_rgba(0,0,0,1)]">VER POKÉMONES</a>
      </section>

      <section id="lista" className="p-10 md:p-20">
        <div className="max-w-6xl mx-auto mb-10 p-8 bg-slate-100 rounded-[40px] flex flex-wrap gap-6 items-end justify-center shadow-xl border border-slate-200">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Color</label>
            <select onChange={(e) => setColorElegido(e.target.value)} className="bg-white border-2 border-slate-200 py-3 px-5 rounded-[40px] text-sm font-bold outline-none focus:border-red-500 transition-all w-52">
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
            <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Sexo</label>
            <select onChange={(e) => setGeneroElegido(e.target.value)} className="bg-white border-2 border-slate-200 py-3 px-5 rounded-[40px] text-sm font-bold outline-none focus:border-red-500 transition-all w-52">
              <option value="">Ambos Sexos</option>
              <option value="male">Macho</option>
              <option value="female">Hembra</option>
            </select>
          </div>
          <button onClick={aplicarFiltros} className="bg-slate-900 text-white px-10 py-3.5 rounded-[40px] text-xs font-black shadow-lg hover:bg-red-600 hover:scale-105 transition-all uppercase">Aplicar Filtros</button>
        </div>

        <div className="max-w-7xl mx-auto">
          {cargando ? (
            <Loading/> 
          ) : pokemonesFiltrados.length == 0 ? ( 
            <SinResultados alResetear={() => {
              setColorElegido("");
              setGeneroElegido("");
              setPokemonesFiltrados(todosLosPokemones);
            }}/>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {pokemonesFiltrados.map((p) => (
                <TarjetaPokemon key={p.id} pokemon={p} /> 
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}