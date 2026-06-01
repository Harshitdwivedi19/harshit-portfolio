export default function Education() {
  return (
    <section id="education" className="py-24 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Education
      </h2>

      <div className="max-w-4xl mx-auto space-y-8">

        {/* M.E. */}
        <div className="glass p-8 rounded-3xl hover:scale-[1.02] transition duration-300">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="text-2xl font-bold">
              M.E. in Artificial Intelligence
            </h3>

            <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
              Final Year
            </span>
          </div>

          <p className="text-blue-400 mt-3 font-medium">
            Chandigarh University
          </p>

          <p className="text-gray-400 mt-2">
            2025 – 2027
          </p>

          <p className="text-gray-300 mt-4">
            Specializing in Artificial Intelligence with a focus on Machine Learning,
            Generative AI, Agentic AI Systems, and Applied AI Research.
          </p>
        </div>

        {/* B.Tech */}
        <div className="glass p-8 rounded-3xl hover:scale-[1.02] transition duration-300">
          <h3 className="text-2xl font-bold">
            B.Tech in Computer Science Engineering (AI & DS)
          </h3>

          <p className="text-blue-400 mt-3 font-medium">
            Kurukshetra University
          </p>

          <p className="text-gray-400 mt-2">
            2021 – 2025
          </p>

          <p className="text-gray-300 mt-4">
            Developed a strong foundation in Artificial Intelligence,
            Data Science, Machine Learning, Data Analytics, Computer Networks,
            Database Management Systems, and Software Development.
          </p>
        </div>

      </div>
    </section>
  );
}