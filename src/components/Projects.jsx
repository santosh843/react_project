import React from "react";

const projects = [
  {
    title: "Sales Data Importer",
    description: "A data-import application built to load sales records into a relational database. This project demonstrates structured data ingestion and SQL fundamentals.",
    tech: ["Python", "SQLite", "SQL"],
    link: "https://github.com/santosh843",
    status: "Existing project",
  },
  {
    title: "AWS Event-Driven Data Platform",
    description: "A portfolio project in development exploring event-triggered ingestion, validation, transformation, and monitoring of data workflows.",
    tech: ["Python", "AWS S3", "Lambda", "Glue", "PySpark"],
    status: "In development",
  },
  {
    title: "Residual Payment Processing Platform",
    description: "A portfolio project in development focused on transaction validation, commission calculations, reconciliation, and auditable processing.",
    tech: ["Python", "SQL", "AWS", "Snowflake"],
    status: "In development",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-gray-900 px-4 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center text-3xl font-bold">Selected Projects</h2>
        <p className="mb-12 text-center text-gray-400">A mix of existing work and projects currently being built.</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="flex flex-col rounded-xl border border-gray-800 bg-gray-950 p-6 shadow-lg">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-teal-300">{project.status}</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold">{project.title}</h3>
              <p className="mb-5 flex-1 leading-7 text-gray-400">{project.description}</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span key={item} className="rounded-md bg-gray-800 px-2.5 py-1.5 text-xs text-gray-300">{item}</span>
                ))}
              </div>
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-300 hover:text-teal-200">
                  Explore GitHub →
                </a>
              ) : (
                <span className="text-sm text-gray-500">Repository coming when implementation is ready</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
