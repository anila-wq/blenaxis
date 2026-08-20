import { BLENAXIS_MODULES } from "@/lib/modules";
import { prisma } from "@/lib/prisma";
import { ProjectForm } from "@/components/project-form";
import { ProjectList } from "@/components/project-list";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">Blenaxis Cloud Agent Environment</p>
        <h1>Construction SaaS Development Dashboard</h1>
        <p className="lede">
          Manage module-scoped projects across the Blenaxis platform. Create a
          project below to verify the development environment end to end.
        </p>
      </header>

      <section className="panel">
        <h2>Platform Modules</h2>
        <ul className="module-grid">
          {BLENAXIS_MODULES.map((moduleName) => (
            <li key={moduleName}>{moduleName}</li>
          ))}
        </ul>
      </section>

      <section className="panel two-column">
        <ProjectForm modules={BLENAXIS_MODULES} />
        <ProjectList initialProjects={projects} />
      </section>
    </main>
  );
}
