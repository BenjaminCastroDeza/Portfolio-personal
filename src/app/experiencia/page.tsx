export default function Experiencia() {
  return (
    <div className="max-w-[960px] mx-auto px-8">
      {/* Experience Section */}
      <section className="mt-[128px]">
        <header className="mb-16">
          <p className="font-mono-label text-mono-label text-on-surface-variant uppercase mb-4 tracking-widest">
            /history/professional
          </p>
          <h1 className="font-h1 text-h1 text-on-surface">Experiencia y Educación</h1>
        </header>
        
        <div className="space-y-16">
          {/* Role 1 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-outline-variant">
            <div className="md:col-span-1">
              <span className="font-mono-label text-mono-label text-outline uppercase tracking-wider">
                ACTUALIDAD
              </span>
            </div>
            <div className="md:col-span-3">
              <h3 className="font-h3 text-h3 text-on-surface mb-2">
                Ingeniería Informática
              </h3>
              <p className="font-mono-label text-mono-label text-on-primary-container mb-6">
                DUOC UC - VIÑA DEL MAR
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                Cursando el cuarto año de la carrera. Formación sólida en desarrollo de software, modelado de bases de datos, metodologías ágiles y arquitecturas de sistemas. Preparándome para retos en el ecosistema Full Stack.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-surface-container-high font-mono-label text-[11px] text-on-surface-variant">SOFTWARE_DESIGN</span>
                <span className="px-3 py-1 bg-surface-container-high font-mono-label text-[11px] text-on-surface-variant">DATABASES</span>
                <span className="px-3 py-1 bg-surface-container-high font-mono-label text-[11px] text-on-surface-variant">ALGORITHMS</span>
              </div>
            </div>
          </div>

          {/* Role 2 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-outline-variant">
            <div className="md:col-span-1">
              <span className="font-mono-label text-mono-label text-outline uppercase tracking-wider">
                PROYECTOS ACADÉMICOS
              </span>
            </div>
            <div className="md:col-span-3">
              <h3 className="font-h3 text-h3 text-on-surface mb-2">
                Desarrollador Full Stack (Freelance / Estudiante)
              </h3>
              <p className="font-mono-label text-mono-label text-on-primary-container mb-6">
                PROYECTOS INDEPENDIENTES
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                Desarrollo de aplicaciones de escritorio y web integrando tecnologías modernas como React, Java Spring y Python. Diseño de sistemas de reservas y gestión.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-surface-container-high font-mono-label text-[11px] text-on-surface-variant">REACT</span>
                <span className="px-3 py-1 bg-surface-container-high font-mono-label text-[11px] text-on-surface-variant">SPRING</span>
                <span className="px-3 py-1 bg-surface-container-high font-mono-label text-[11px] text-on-surface-variant">PYTHON</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="mt-[128px]">
        <header className="mb-16">
          <p className="font-mono-label text-mono-label text-on-surface-variant uppercase mb-4 tracking-widest">
            /logic/capabilities
          </p>
          <h2 className="font-h2 text-h2 text-on-surface">Technical Stack</h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Languages */}
          <div className="p-8 border border-outline-variant bg-white">
            <span className="material-symbols-outlined text-primary mb-6 text-[24px]">terminal</span>
            <h3 className="font-mono-label text-mono-label text-on-surface uppercase tracking-widest mb-6 pb-2 border-b border-surface-container">
              LENGUAJES
            </h3>
            <ul className="space-y-3 font-body-md text-on-surface-variant">
              <li className="flex justify-between items-center">
                <span>TypeScript / JavaScript</span>
                <span className="text-[10px] font-mono-label text-outline">AVANZADO</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Java</span>
                <span className="text-[10px] font-mono-label text-outline">INTERMEDIO</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Python</span>
                <span className="text-[10px] font-mono-label text-outline">INTERMEDIO</span>
              </li>
              <li className="flex justify-between items-center">
                <span>SQL / PL/SQL</span>
                <span className="text-[10px] font-mono-label text-outline">AVANZADO</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Frameworks */}
          <div className="p-8 border border-outline-variant bg-white">
            <span className="material-symbols-outlined text-primary mb-6 text-[24px]">layers</span>
            <h3 className="font-mono-label text-mono-label text-on-surface uppercase tracking-widest mb-6 pb-2 border-b border-surface-container">
              FRAMEWORKS & LIBRERÍAS
            </h3>
            <ul className="space-y-3 font-body-md text-on-surface-variant">
              <li className="flex justify-between items-center">
                <span>React</span>
                <span className="text-[10px] font-mono-label text-outline">FRONTEND</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Next.js</span>
                <span className="text-[10px] font-mono-label text-outline">FULLSTACK</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Tailwind CSS</span>
                <span className="text-[10px] font-mono-label text-outline">STYLING</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Spring Boot</span>
                <span className="text-[10px] font-mono-label text-outline">BACKEND</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Tools & Infra */}
          <div className="p-8 border border-outline-variant bg-white">
            <span className="material-symbols-outlined text-primary mb-6 text-[24px]">settings_ethernet</span>
            <h3 className="font-mono-label text-mono-label text-on-surface uppercase tracking-widest mb-6 pb-2 border-b border-surface-container">
              HERRAMIENTAS
            </h3>
            <ul className="space-y-3 font-body-md text-on-surface-variant">
              <li className="flex justify-between items-center">
                <span>Git & GitHub</span>
                <span className="text-[10px] font-mono-label text-outline">VCS</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Vercel</span>
                <span className="text-[10px] font-mono-label text-outline">DEPLOY</span>
              </li>
              <li className="flex justify-between items-center">
                <span>HTML / SCSS</span>
                <span className="text-[10px] font-mono-label text-outline">MARKUP</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Bases de Datos Relacionales</span>
                <span className="text-[10px] font-mono-label text-outline">STORAGE</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Certifications/Additional */}
      <section className="mt-[128px] mb-[128px]">
        <div className="p-12 bg-surface-container-low border border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="font-mono-label text-mono-label text-on-surface uppercase tracking-widest mb-6">
                OBJETIVOS PROFESIONALES
              </h4>
              <ul className="space-y-4 font-body-md text-on-surface-variant">
                <li>- Desarrollar software de alto impacto y rendimiento.</li>
                <li>- Contribuir en arquitecturas web y aplicaciones de escritorio.</li>
                <li>- Ampliar mis conocimientos en el ecosistema Full Stack moderno.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono-label text-mono-label text-on-surface uppercase tracking-widest mb-6">
                EDUCACIÓN
              </h4>
              <div className="space-y-4">
                <div>
                  <p className="font-body-md text-on-surface font-semibold">
                    Ingeniería Informática
                  </p>
                  <p className="font-caption text-caption text-outline">
                    DuocUC Viña del Mar | Cursando 4to Año
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
