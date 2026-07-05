import ProjectForm from "../ProjectForm";
export default function NewProjectPage() {
  return (
    <div>
      <p style={{ fontFamily: '"IBM Plex Mono"', fontSize: "0.68rem", textTransform: "uppercase",
        letterSpacing: "0.08em", color: "var(--cyan)", marginBottom: "0.25rem" }}>Admin · Projects</p>
      <h1 style={{ fontFamily: '"Fraunces", serif', fontSize: "1.75rem",
        fontWeight: 600, color: "var(--text)", marginBottom: "2rem" }}>New Project</h1>
      <ProjectForm />
    </div>
  );
}
