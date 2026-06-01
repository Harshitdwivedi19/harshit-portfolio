const skills = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "LangChain",
  "Agentic AI",
  "RAG",
  "SQL",
  "Power BI",
  "Streamlit",
  "Numpy",
  "Pandas"
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Skills
      </h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {skills.map((skill) => (
          <div
            key={skill}
            className="glass p-6 rounded-2xl hover:scale-105 hover:border-blue-500 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}