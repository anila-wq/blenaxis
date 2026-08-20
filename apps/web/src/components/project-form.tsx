"use client";

import { FormEvent, useState } from "react";
import type { BlenaxisModule } from "@/lib/modules";

type ProjectFormProps = {
  modules: readonly BlenaxisModule[];
};

export function ProjectForm({ modules }: ProjectFormProps) {
  const [name, setName] = useState("");
  const [moduleName, setModuleName] = useState<BlenaxisModule>(modules[0]);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, module: moduleName, description }),
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.error ?? "Failed to create project.");
      }

      setName("");
      setDescription("");
      setStatus("Project created. Refreshing list...");
      window.location.reload();
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Failed to create project.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="stack" onSubmit={handleSubmit}>
      <h2>Create Project</h2>
      <label>
        Project name
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Skyline Tower Phase 1"
        />
      </label>
      <label>
        Module
        <select
          value={moduleName}
          onChange={(event) =>
            setModuleName(event.target.value as BlenaxisModule)
          }
        >
          {modules.map((moduleOption) => (
            <option key={moduleOption} value={moduleOption}>
              {moduleOption}
            </option>
          ))}
        </select>
      </label>
      <label>
        Description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Optional project notes"
        />
      </label>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating..." : "Create project"}
      </button>
      {status ? <p className="status">{status}</p> : null}
    </form>
  );
}
