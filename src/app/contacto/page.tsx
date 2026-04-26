import Image from "next/image";
import Link from "next/link";

export default function Contacto() {
  return (
    <div className="max-w-[960px] mx-auto px-8 pt-24 pb-32">
      {/* Hero Section */}
      <section className="mb-32">
        <h1 className="font-h1 text-h1 text-on-background mb-8">Establish connection.</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          ¿Buscas colaborar en proyectos de desarrollo de software o páginas web? 
          Inicia una consulta profesional a través del formulario o encuéntrame en mis redes.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        {/* Contact Form */}
        <div className="md:col-span-7">
          <form className="space-y-8">
            <div className="space-y-2">
              <label htmlFor="name" className="font-mono-label text-mono-label uppercase text-outline">
                01_IDENTIFIER
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="FULL NAME"
                className="w-full bg-transparent border border-outline-variant px-4 py-3 focus:border-primary focus:outline-none focus:ring-0 rounded-none font-mono text-sm placeholder:text-outline-variant"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="font-mono-label text-mono-label uppercase text-outline">
                02_ENDPOINT
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border border-outline-variant px-4 py-3 focus:border-primary focus:outline-none focus:ring-0 rounded-none font-mono text-sm placeholder:text-outline-variant"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="font-mono-label text-mono-label uppercase text-outline">
                03_DATA_PAYLOAD
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="WRITE YOUR MESSAGE HERE..."
                className="w-full bg-transparent border border-outline-variant px-4 py-3 focus:border-primary focus:outline-none focus:ring-0 rounded-none font-mono text-sm placeholder:text-outline-variant resize-none"
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="inline-flex items-center gap-4 bg-primary text-on-primary px-8 py-4 font-mono-label text-mono-label uppercase tracking-widest hover:opacity-90 transition-opacity cursor-pointer"
            >
              TRANSMIT_DATA
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </form>
        </div>

        {/* Side Metadata & Links */}
        <div className="md:col-span-5 space-y-16">
          {/* Directory */}
          <div>
            <h3 className="font-mono-label text-mono-label uppercase text-outline mb-6">PUBLIC_KEYS</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="https://github.com/BenjaminCastroDeza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-outline-variant pb-4 hover:border-primary transition-colors"
                >
                  <span className="font-h3 text-h3">GitHub</span>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary">arrow_outward</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="group flex items-center justify-between border-b border-outline-variant pb-4 hover:border-primary transition-colors"
                >
                  <span className="font-h3 text-h3">LinkedIn</span>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary">arrow_outward</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Access */}
          <div>
            <h3 className="font-mono-label text-mono-label uppercase text-outline mb-6">DIRECT_ACCESS</h3>
            <div className="p-8 bg-surface-container border border-outline-variant">
              <p className="font-mono text-sm mb-2 text-on-surface-variant">SECURE_EMAIL:</p>
              <a href="mailto:benjamin.castro@example.com" className="font-body-lg text-body-lg font-bold hover:underline">
                benjamin.castro@example.com
              </a>
              <div className="mt-8">
                <p className="font-mono text-[10px] text-outline leading-tight">
                  ENCRYPTION: TLS 1.3<br />
                  STATUS: LISTENING<br />
                  LOCATION: CHILE (GMT-4)
                </p>
              </div>
            </div>
          </div>

          {/* Abstract Decorative Card */}
          <div className="w-full aspect-square border border-outline-variant overflow-hidden relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgghPQWdTtBE4F2Lz2uf2wdt_TikiF9ZTtCg8M7M3TaNlQd7Zg3vE5zI1ZDoDNkfT_Up4B-KPy6Hj4WEFY8ExyZCpoDDWg-3H9CodRu45o54N4V6mb7NCluyxB8PPPmJ3Z8d6mIIuMbVAXSmwBi8Vqd8aZLqTFZd4U1MbpIWaH57PEs9kiF18MYZw0kF26tYMafj-WAJjRTiiQrFA2_GGaxw4oqqIidTAxjFDxm5uoByIXs5QEDxDKS-tz_u2soTuIBPHk_SQgdUk"
              alt="Minimalist abstract digital landscape"
              fill
              className="object-cover grayscale opacity-80"
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
}
