export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24"
    >
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-8">
          Contacto
        </h2>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Nombre"
            className="w-full p-4 rounded-lg text-black"
          />

          <input
            type="email"
            placeholder="Correo"
            className="w-full p-4 rounded-lg text-black"
          />

          <textarea
            rows={5}
            placeholder="Mensaje"
            className="w-full p-4 rounded-lg text-black"
          />

          <button
            className="bg-secondary text-black px-6 py-3 rounded-lg"
          >
            Enviar
          </button>

        </form>
      </div>
    </section>
  );
}