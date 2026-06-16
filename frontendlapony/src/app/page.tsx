export default function Home() {
  return (
    <main className="min-h-screen bg-ponyBg flex flex-col items-center justify-center p-6 text-center">
      {/* Tarjeta principal con estética limpia y bordes suaves */}
      <div className="max-w-xl bg-white p-12 rounded-2xl shadow-sm border border-slate-100">
        <span className="text-ponyBlue font-semibold tracking-wider uppercase text-xs bg-ponyBlue-light px-3 py-1 rounded-full">
          Próximamente
        </span>

        <h1 className="text-4xl font-bold text-slate-800 mt-4 mb-3 tracking-tight">
          La Pony Pastelería
        </h1>

        <p className="text-slate-500 mb-8 leading-relaxed text-sm">
          Un espacio dulce, minimalista y lleno de detalles. Estamos horneando
          una experiencia increíble para que hagas tus pedidos online en tiempo
          real.
        </p>

        {/* Botón interactivo con el azul que elegimos */}
        <button className="bg-ponyBlue hover:bg-ponyBlue-dark text-white font-medium px-6 py-3 rounded-xl transition-colors duration-200 shadow-md shadow-sky-100 text-sm">
          Explorar Catálogo
        </button>
      </div>
    </main>
  );
}
