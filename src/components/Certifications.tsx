export default function Certifications() {
  const certifications = [
  {
    title: "Programming in C++",
    issuer: "Udemy",
    description:
      "Learned object-oriented programming, data structures fundamentals, problem-solving techniques, and modern C++ development."
  },
  {
    title: "Agentic AI",
    issuer: "Udemy",
    description:
      "Studied AI agents, LangChain, RAG pipelines, prompt engineering, tool calling, and multi-agent workflows."
  },
  {
    title: "Python Programming",
    issuer: "Coursera",
    description:
      "Built a strong foundation in Python programming including functions, data structures, file handling, and automation."
  },
  {
    title: "Data Science Training",
    issuer: "Internshala",
    description:
      "Completed training in data analysis, machine learning, data visualization, and predictive modeling using Python."
  }
];

  return (
    <section className="py-24 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
  {certifications.map((cert, index) => (
    <div
      key={index}
      className="glass rounded-2xl p-6 hover:border-blue-500 hover:scale-105 transition duration-300"
    >
      <h3 className="text-xl font-bold text-blue-400">
        {cert.title}
      </h3>

      <p className="text-gray-400 mt-2">
        {cert.issuer}
      </p>

      <p className="text-gray-300 mt-4">
        {cert.description}
      </p>
    </div>
  ))}
</div>
    </section>
  );
}