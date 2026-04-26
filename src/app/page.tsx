import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-[960px] mx-auto px-8">
      {/* Hero Section */}
      <section className="pt-section-padding pb-section-padding">
        <div className="max-w-[720px]">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono-label text-mono-label text-on-secondary-container bg-secondary-container px-3 py-1">
              AVAILABLE_FOR_HIRE
            </span>
            <span className="w-12 h-[1px] bg-outline-variant"></span>
            <span className="font-mono-label text-mono-label text-outline uppercase">
              DUOC_UC_VER_4.0
            </span>
          </div>
          <h1 className="font-h1 text-h1 text-on-background mb-8">
            Desarrollador Full Stack y estudiante de Ingeniería Informática.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
            Actualmente cursando mi cuarto año de Ingeniería Informática en DuocUC Viña del Mar.
            Me especializo en crear aplicaciones de escritorio y web, utilizando tecnologías como React, Tailwind CSS y arquitecturas escalables.
          </p>
          <div className="flex gap-4">
            <Link
              href="https://github.com/BenjaminCastroDeza"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-on-primary px-8 py-4 font-mono-label text-mono-label uppercase border border-primary hover:bg-transparent hover:text-primary transition-all inline-block"
            >
              VIEW_REPOSITORIES
            </Link>
            <Link
              href="/experiencia"
              className="border border-outline px-8 py-4 font-mono-label text-mono-label uppercase text-on-surface hover:bg-surface-container transition-all inline-block"
            >
              READ_JOURNAL
            </Link>
          </div>
        </div>
      </section>

      {/* Specialization Section */}
      <section className="pb-section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-element-gap border-t border-outline-variant pt-16">
          <div className="flex flex-col gap-4">
            <span className="font-mono-label text-mono-label text-outline">01_FRONTEND</span>
            <h3 className="font-h3 text-h3">Web Development</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Creación de interfaces modernas y responsivas utilizando React, Next.js, TypeScript y Tailwind CSS.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-mono-label text-mono-label text-outline">02_BACKEND</span>
            <h3 className="font-h3 text-h3">Systems & APIs</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Desarrollo de lógica de servidor con Java (Spring), Python y gestión de bases de datos relacionales (SQL, PL/SQL).
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-mono-label text-mono-label text-outline">03_NATIVE</span>
            <h3 className="font-h3 text-h3">Mobile & Desktop</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Experiencia construyendo aplicaciones móviles nativas o híbridas y software de escritorio enfocado en rendimiento.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Project Layout (Asymmetric) */}
      <section className="pb-section-padding">
        <div className="flex flex-col gap-12">
          <div className="flex justify-between items-end border-b border-outline-variant pb-4">
            <h2 className="font-h2 text-h2 uppercase tracking-tighter">PROJECT_LOG</h2>
            <Link href="/proyectos" className="font-mono-label text-mono-label text-outline hover:text-primary transition-colors">
              VIEW_ALL_PROJECTS
            </Link>
          </div>
          <div className="grid grid-cols-12 gap-8 items-start">
            {/* Project Image */}
            <div className="col-span-12 md:col-span-8 border border-outline-variant bg-surface-container overflow-hidden relative h-[480px]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaJ_5cI0SjbSJhBlmW0B3tLl8WdPbLDiZ7n9eVRikasGIRNFp6uxE6cF6c-5FFooggjPKX8VBYrU_hLDA5OCYNjlwijB04rBo_1u58HCBFdTaWaOU8fBdgTr3bQUNTy1E0pwpNP86Rq_ypkUuyKfDlCOxDauHqVOBm75EYlDdZemMJ2OHffPBmtsv4a2YDsnuDIBJbm_0dre7AL8icby-j2DcMR9ix4jogn-9yCN64HSnRgWpmO18PEHgvoPqJkDzyLYNitzOvT6k"
                alt="Code analysis"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                unoptimized
              />
            </div>
            {/* Project Info */}
            <div className="col-span-12 md:col-span-4 flex flex-col gap-6 pt-4">
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-surface-container-high font-mono-label text-[10px] text-on-surface-variant">TYPESCRIPT</span>
                <span className="px-2 py-1 bg-surface-container-high font-mono-label text-[10px] text-on-surface-variant">JAVA</span>
                <span className="px-2 py-1 bg-surface-container-high font-mono-label text-[10px] text-on-surface-variant">SCSS</span>
              </div>
              <h3 className="font-h2 text-h2 uppercase">Aplicación de Reservas</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Una aplicación móvil diseñada para facilitar y agendar reservas en un restaurante, integrando una interfaz fluida y lógica robusta en el backend.
              </p>
              <Link
                href="https://github.com/BenjaminCastroDeza/aplicacion-movil-2"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-label text-mono-label text-primary border-b border-primary w-fit pb-1 hover:text-outline hover:border-outline-variant transition-colors uppercase"
              >
                EXPLORE_REPOSITORY
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack Section (Data Table Inspired) */}
      <section className="pb-section-padding">
        <div className="border border-outline-variant">
          <div className="bg-surface-container px-8 py-4 border-b border-outline-variant">
            <span className="font-mono-label text-mono-label text-on-surface uppercase">SYSTEM_CAPABILITIES_MANIFEST</span>
          </div>
          <table className="w-full text-left font-body-md">
            <tbody className="divide-y divide-outline-variant">
              <tr>
                <td className="px-8 py-6 font-mono-label text-outline uppercase w-1/3">Languages</td>
                <td className="px-8 py-6 text-on-surface">TypeScript, Java, Python, SQL, PL/SQL, HTML, SCSS</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-mono-label text-outline uppercase w-1/3">Frameworks</td>
                <td className="px-8 py-6 text-on-surface">React, Next.js, Tailwind CSS, Spring</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-mono-label text-outline uppercase w-1/3">Methodologies</td>
                <td className="px-8 py-6 text-on-surface">Domain Driven Design, MVC, Agile, Responsive Design</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
