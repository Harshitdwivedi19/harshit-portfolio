const projects = [
  {
    title: "Food Vision",
    desc: "Food recognition system using AI."
  },
  {
    title: "Diabetes Prediction",
    desc: "XGBoost + SHAP + SMOTE."
  },
  {
    title: "Agentic AI Learning Hub",
    desc: "LangChain and RAG experiments."
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-8">
      <h2 className="text-4xl font-bold mb-8">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="glass p-6 rounded-2xl"
          >
            <h3 className="text-xl font-bold">
              {project.title}
            </h3>

            <p className="text-gray-400 mt-2">
              {project.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}