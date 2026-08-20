type Project = {
  id: string;
  name: string;
  description: string | null;
  module: string;
  createdAt: Date;
};

type ProjectListProps = {
  initialProjects: Project[];
};

export function ProjectList({ initialProjects }: ProjectListProps) {
  return (
    <div className="stack">
      <h2>Recent Projects</h2>
      {initialProjects.length === 0 ? (
        <p className="empty">No projects yet. Create one to verify persistence.</p>
      ) : (
        <ul className="project-list">
          {initialProjects.map((project) => (
            <li key={project.id} className="project-card">
              <span className="badge">{project.module}</span>
              <h3>{project.name}</h3>
              {project.description ? <p>{project.description}</p> : null}
              <p>
                Created {new Date(project.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
