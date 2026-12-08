import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { EASE } from "../lib/utils";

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

const chips = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
};
const chip = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-16 md:py-28">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Expertise"
          lines={["Technical", "*proficiency.*"]}
          aside="A comprehensive overview of the technologies and tools I leverage to build intelligent solutions."
        />

        <div>
          {skillGroups.map((g, gi) => (
            <div key={g.title} className="group relative">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: EASE, delay: gi * 0.1 }}
                className="hairline origin-left"
              />
              {/* Hover wash */}
              <div className="pointer-events-none absolute inset-0 origin-top scale-y-0 bg-ink/[0.025] transition-transform duration-700 ease-expo group-hover:scale-y-100" />

              <div className="relative grid gap-6 py-10 md:py-12 xl:grid-cols-12 xl:gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.1, ease: EASE }}
                  className="flex items-start gap-6 xl:col-span-4"
                >
                  <span className="label pt-2">0{gi + 1}</span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight text-ink transition-transform duration-700 ease-expo group-hover:translate-x-2 md:text-3xl">
                      {g.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">{g.note}</p>
                  </div>
                </motion.div>

                <motion.ul
                  variants={chips}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  className="grid grid-cols-2 content-start gap-2 sm:gap-2.5 md:grid-cols-4 xl:col-span-8"
                >
                  {g.skills.map((s) => (
                    <motion.li
                      key={s.name}
                      variants={chip}
                      className="spotlight group/chip flex min-w-0 items-center gap-2 rounded-full border border-line bg-surface py-2 pl-1.5 pr-3 sm:gap-2.5 sm:pl-2 sm:pr-4 transition-[border-color,background-color] duration-500 ease-expo hover:border-ink/25 hover:bg-elevated"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink/[0.04]">
                        {s.icon ? (
                          <img
                            src={s.icon}
                            alt=""
                            className={`h-4 w-4 object-contain opacity-70 grayscale transition-all duration-500 group-hover/chip:opacity-100 group-hover/chip:grayscale-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:grayscale-0 ${s.invert ? "invert" : ""}`}
                          />
                        ) : (
                          <span className="font-mono text-[10px] font-medium text-muted transition-colors duration-500 group-hover/chip:text-accent [@media(hover:none)]:text-accent">{s.name[0]}</span>
                        )}
                      </span>
                      <span className="truncate whitespace-nowrap text-[13px] text-muted transition-colors sm:text-sm duration-500 group-hover/chip:text-ink [@media(hover:none)]:text-ink">{s.name}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          ))}
          <div className="hairline" />
        </div>
      </div>
    </section>
  );
}
