export default function Experience() {
  const experiences = [
    {
      role: "Data Science Intern",
      company: "Imbibe",
      description:
        "Worked on data analysis, machine learning workflows, model evaluation, and data visualization techniques."
    },
    {
  role: "Data Science Trainee",
  company: "Imarticus Learning",
  description:
    "Completed hands-on training in Data Science, Machine Learning, Python, SQL, Power BI, and data analytics. Worked on real-world datasets and predictive modeling projects."
},
{
  role: "Data Analytics Trainee",
  company: "Trainity",
  description:
    "Gained practical experience in Data Analytics through industry-oriented projects involving SQL, Excel, Power BI, business intelligence, and data-driven decision making."
}
  ];

  return (
    <section id="experience" className="py-24 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Experience
      </h2>

      <div className="max-w-4xl mx-auto space-y-8">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="glass rounded-3xl p-8 hover:scale-[1.02] transition duration-300"
          >
            <h3 className="text-2xl font-bold text-blue-400">
              {exp.role}
            </h3>

            <p className="text-gray-400 mt-2">
              {exp.company}
            </p>

            <p className="mt-4 text-gray-300">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}