import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { EASE, reveal } from "../lib/utils";

const chips = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
};
const chip = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const skillGroups = [
  {
    title: "AI & Machine Learning",
    note: "Deep learning, LLMs, NLP and computer vision",
    skills: [
      { name: "PyTorch" },
      { name: "TensorFlow", icon: "/icons/tensorflow.svg" },
      { name: "Keras", icon: "/icons/Keras.svg" },
      { name: "Hugging Face" },
      { name: "Transformers" },
      { name: "RAG · FAISS" },
      { name: "scikit-learn", icon: "/icons/scikit-learn.svg" },
      { name: "OpenCV" },
      { name: "MediaPipe" },
      { name: "NLTK", icon: "/icons/nltk.svg" },
      { name: "NumPy", icon: "/icons/numpy.svg" },
      { name: "Pandas", icon: "/icons/pandas.svg" },
    ],
  },
  {
    title: "Backend & Deployment",
    note: "APIs, model serving and tooling",
    skills: [
      { name: "Python", icon: "/icons/python.svg" },
      { name: "FastAPI" },
      { name: "Streamlit" },
      { name: "Django", icon: "/icons/django.svg" },
      { name: "REST APIs" },
      { name: "Docker" },
      { name: "Postman" },
      { name: "Java", icon: "/icons/java.svg" },
      { name: "C++", icon: "/icons/c++.svg" },
      { name: "Git", icon: "/icons/git.svg" },
      { name: "GitHub", icon: "/icons/github.svg" },
      { name: "Linux" },
    ],
  },
  {
    title: "Frontend & Design",
    note: "Interfaces for AI products",
    skills: [
      { name: "React", icon: "/icons/react.svg" },
      { name: "TypeScript" },
      { name: "Node.js" },
      { name: "JavaScript", icon: "/icons/js.svg" },
      { name: "Tailwind", icon: "/icons/tailwind.svg" },
      { name: "HTML5", icon: "/icons/html.svg" },
      { name: "CSS3", icon: "/icons/css.svg" },
      { name: "Figma", icon: "/icons/figma.svg" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-16 md:py-28">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Skills"
          lines={["Technical", "*proficiency.*"]}
          aside="A comprehensive overview of the technologies and tools I leverage to build intelligent solutions."
        />

        <div>
          {skillGroups.map((g, gi) => (
            <motion.div key={g.title} {...reveal}>
              <div className="hairline" />
              <div className="grid gap-6 py-10 md:py-12 xl:grid-cols-12 xl:gap-6">
                <div className="flex items-start gap-6 xl:col-span-4">
                  <span className="label pt-2">0{gi + 1}</span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">{g.title}</h3>
                    <p className="mt-2 text-sm text-muted">{g.note}</p>
                  </div>
                </div>

                <motion.ul variants={chips} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="grid grid-cols-2 content-start gap-2 sm:gap-2.5 md:grid-cols-4 xl:col-span-8">
                  {g.skills.map((s) => (
                    <motion.li key={s.name} variants={chip} className="flex min-w-0 items-center gap-2 rounded-full border border-line bg-surface py-2 pl-1.5 pr-3 sm:gap-2.5 sm:pl-2 sm:pr-4">
                      <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink/[0.04]">
                        {s.icon ? (
                          <img src={s.icon} alt="" className="h-4 w-4 object-contain" />
                        ) : (
                          <span className="font-mono text-[10px] font-medium text-accent">{s.name[0]}</span>
                        )}
                      </span>
                      <span className="truncate whitespace-nowrap text-[13px] text-ink sm:text-sm">{s.name}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          ))}
          <div className="hairline" />
        </div>
      </div>
    </section>
  );
}
