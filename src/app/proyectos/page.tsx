import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: "aplicacion-movil",
    title: "APLICACIÓN MÓVIL",
    year: "2024",
    description: "Una aplicación móvil diseñada para facilitar y agendar reservas en un restaurante.",
    tech: ["TYPESCRIPT", "JAVA", "SCSS", "HTML"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwb9EsnZRJENGJKinilvaGYKnfsqCRiE3NhXRQYiArHHJBXjd1NL-gTzxE8ejpxqhPZBjoOvKwGJbfl5Ssvh-h7GzHAzT6WrI7WaDvdbS9lB-FtKe3SvYLm1T5ZC2ld5TH-G1ExRYKztOlJkGj_Yq_nUUrC2Om-4cTsShTs4HwSM-eyAY6_hY66nO91efS_Jsp8eY-fyl-gde3MuZ8td0ayMf7n0EB837QbXQumZYGMSNkNURWt-zftTh4LCFxcYQ2qRpbObk_Ixk",
    repoUrl: "https://github.com/BenjaminCastroDeza/aplicacion-movil-2"
  },
  {
    id: "biblioteca-spring",
    title: "BIBLIOTECA SPRING",
    year: "2024",
    description: "Sistema backend para la gestión de una biblioteca implementado con Spring Boot y Java.",
    tech: ["JAVA", "SPRING BOOT", "SQL"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1yoVt8tlA34chkaOfKIZ9zKJD233n7-tEy_oZizcDpyxgg1A6f0wnccoDV7MpcF_RevUD2jq1EaJY-xSVxeLLunTTRaWyyjM1egDlnqzg5uAlkfypy4cczSTyY_qLy2yoXu9SvX_f9Pq1_aSFqgnq-MtVhvScZJZydvmygjbtw4xsk_A547tp0n5VaFmpgrL7qR8zsSeB1Y-xS-1ZrPg3Wx54ua7sqmE5Q9P-vu7pM2EUerSffitlQZ0K2JXRlZjSeB7FprA6EdM",
    repoUrl: "https://github.com/BenjaminCastroDeza/biblioteca-spring"
  },
  {
    id: "prueba-python",
    title: "ANÁLISIS PYTHON",
    year: "2023",
    description: "Scripts y pruebas de análisis de datos o lógica implementada íntegramente en Python.",
    tech: ["PYTHON"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5KvxSgiERV3CtEXs6wPDTKd-TkHd01F2b_YIxOVaeEWbEw9sTVYCurC-xzcq1lOznPlRqO8M0AxcknKyUmmF31RZbRg3Xc78ys4x3ZawBC7_yHv8e5Wrzw5IroANyhsy38QULwGPbdMLmGbmGjPmmdN2xonkKzAzlsnmaHfHDPKBPkVL3ZgUV-saHgxeGB5QkHwKroK6Cqg496DSFU2BwX5RXVcpoNzi6Lk-cb9Q3gilrUVnvX96te18lRCEax6ir630b51YHNBw",
    repoUrl: "https://github.com/BenjaminCastroDeza/Prueba-python"
  },
  {
    id: "prueba-general",
    title: "REPOSITORIO PRUEBA",
    year: "2023",
    description: "Repositorio general de experimentación con diversas tecnologías del ecosistema web.",
    tech: ["MISC"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP38YiGpsJl7FhVJhMt805kECQm4nMm1sfuGwxu7Hi4jZfh3xrkjrysrjaUok3fSJKqdpH8JmSY8PDLsP-9lpbHepGsuF0ciZMLhbd5cxBzIUyKkC3j3CoxNyhJNPU8-L8DfDqCCWMwc825aiYes6NUI4T1W6ZuJ0fQMZGSH_fBr6-0ZrpKLln95KS3QLhhsQl2nIq4wB-sSk6qYpQQGx9Z_QKZtJFUbqV9I6QLgNGnZQjrsJp812yFR9TtTeEuQmOW_SX-cLIG7k",
    repoUrl: "https://github.com/BenjaminCastroDeza/Prueba"
  }
];

export default function Proyectos() {
  return (
    <div className="max-w-[960px] mx-auto px-8 pb-32">
      {/* Hero Section */}
      <section className="pt-section-padding pb-element-gap">
        <h1 className="font-h1 text-h1 text-on-background mb-4">PROYECTOS_V01</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[640px]">
          Una colección técnica de sistemas de software, implementaciones de investigación y experimentos arquitectónicos.
        </p>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-outline-variant mb-element-gap"></div>

      {/* Filter/Utility Bar */}
      <div className="flex justify-between items-center mb-section-padding flex-wrap gap-4">
        <div className="flex gap-4">
          <span className="font-mono-label text-mono-label text-on-surface-variant">FILTER_BY:</span>
          <div className="flex gap-2">
            <span className="font-mono-label text-mono-label bg-surface-container-highest px-2 py-1">ALL</span>
            <span className="font-mono-label text-mono-label text-outline px-2 py-1">WEB</span>
            <span className="font-mono-label text-mono-label text-outline px-2 py-1">MOBILE</span>
            <span className="font-mono-label text-mono-label text-outline px-2 py-1">BACKEND</span>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {projects.map((project) => (
          <article key={project.id} className="border border-outline-variant bg-white p-unit*4 flex flex-col group p-8">
            <div className="aspect-video bg-surface-container-low mb-8 relative overflow-hidden">
              <Image
                src={project.image}
                alt={`Project ${project.title}`}
                fill
                className="object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500"
                unoptimized
              />
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-h3 text-h3 text-on-background">{project.title}</h3>
                <span className="font-mono-label text-mono-label text-outline">{project.year}</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span key={t} className="bg-surface-container px-2 py-1 font-mono-label text-caption">
                    {t}
                  </span>
                ))}
              </div>
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-label text-mono-label border border-primary py-3 text-center uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-2"
              >
                SOURCE_DATA
                <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
