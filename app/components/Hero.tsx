import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="grid lg:grid-cols-2 gap-12 items-center">

        <div>

          <Image
            src="/logo-stepiot.png"
            alt="StepIoT"
            width={220}
            height={220}
          />

          <h1 className="text-5xl md:text-7xl font-bold mt-8">
            Industria 4.0 para la confección
          </h1>

          <p className="text-slate-300 text-xl mt-6">
            Plataforma IIoT diseñada para capturar,
            visualizar y analizar información de producción
            en tiempo real.
          </p>

        </div>

        <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">

          <h3 className="text-xl font-bold mb-6">
            Dashboard Industrial
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-slate-800 p-4 rounded-xl">
              Producción
              <div className="text-3xl font-bold text-cyan-400">
                94%
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl">
              Máquinas
              <div className="text-3xl font-bold text-green-400">
                126
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
