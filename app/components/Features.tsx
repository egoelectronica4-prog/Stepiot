const features = [
  "Monitoreo en tiempo real",
  "Indicadores de productividad",
  "Alertas inteligentes",
  "Visualización web",
  "Integración IoT",
  "Escalabilidad cloud"
];

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          Capacidades
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {features.map((item) => (
            <div
              key={item}
              className="bg-darkCard p-6 rounded-xl"
            >
              {item}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}