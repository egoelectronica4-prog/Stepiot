export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-cyan-400 font-bold text-xl">
          StepIoT
        </h1>

        <div className="hidden md:flex gap-8 text-slate-300">
          <a href="#plataforma">Plataforma</a>
          <a href="#tecnologias">Tecnologías</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#contacto">Contacto</a>
        </div>

      </div>
    </nav>
  );
}