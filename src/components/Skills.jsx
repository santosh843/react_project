import React from "react";

const skillGroups = [
  { title: "Languages", skills: ["Python", "SQL", "JavaScript"] },
  { title: "Backend & APIs", skills: ["FastAPI", "Flask", "Django", "REST APIs", "Boto3"] },
  { title: "AWS & Cloud", skills: ["S3", "Lambda", "Glue", "API Gateway", "Step Functions", "SNS", "SQS", "CloudWatch"] },
  { title: "Data Engineering", skills: ["PySpark", "Pandas", "NumPy", "ETL", "Data Pipelines", "Athena"] },
  { title: "Databases", skills: ["PostgreSQL", "Oracle", "SQL Server", "MySQL", "Snowflake"] },
  { title: "DevOps & Quality", skills: ["Git", "GitHub", "Jenkins", "CI/CD", "Docker", "Kubernetes", "PyTest"] },
];

function Skills() {
  return (
    <section id="skills" className="bg-gray-950 px-4 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center text-3xl font-bold">Technical Skills</h2>
        <p className="mb-12 text-center text-gray-400">Tools and technologies I work with.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-xl border border-gray-800 bg-gray-900 p-6">
              <h3 className="mb-4 text-lg font-semibold text-teal-300">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-md bg-gray-800 px-3 py-2 text-sm text-gray-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
