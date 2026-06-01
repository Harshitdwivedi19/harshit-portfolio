import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Contact
      </h2>

      <div className="max-w-3xl mx-auto glass rounded-3xl p-10 text-center">

        <h3 className="text-2xl font-semibold mb-4">
          Let's Connect
        </h3>

        <p className="text-gray-400 mb-8">
          Interested in AI, Machine Learning,
          Data Science, or research collaborations?
          Feel free to reach out.
        </p>

        <div className="flex justify-center gap-8 text-3xl">

          <a
            href="mailto:dharshit095@gmail.com"
            className="hover:text-blue-400 transition"
          >
            <FaEnvelope />
          </a>

          <a
            href="https://github.com/Harshitdwivedi19"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/harshitdwivedi095"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

        </div>
      </div>
    </section>
  );
}