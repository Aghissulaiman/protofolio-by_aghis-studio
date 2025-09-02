import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiFigma,
  SiAdobeillustrator,
  SiGit,
  SiGithub,
} from "react-icons/si";

const skills = [
  { icon: SiHtml5, color: "text-orange-500", name: "HTML5" },
  { icon: SiCss3, color: "text-blue-500", name: "CSS3" },
  { icon: SiJavascript, color: "text-yellow-400", name: "JavaScript" },
  { icon: SiReact, color: "text-cyan-400", name: "React" },
  { icon: SiVite, color: "text-purple-400", name: "Vite" },
  { icon: SiTailwindcss, color: "text-sky-400", name: "Tailwind CSS" },
  { icon: SiFigma, color: "text-pink-500", name: "Figma" },
  { icon: SiAdobeillustrator, color: "text-red-400", name: "Illustrator" },
  { icon: SiGit, color: "text-orange-600", name: "Git" },
  { icon: SiGithub, color: "text-white", name: "GitHub" },
];

const Skill = () => {
  return (
    <section
      id="skills"
      className="bg-[#0f0f0f] text-white py-20 px-6 font-mono"
    >
      <div className="max-w-6xl mx-auto text-center animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold text-blue-400 drop-shadow-[0_0_15px_#3b82f6] mb-12">
          Keahlian Saya
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 place-items-center">
          {skills.map(({ icon: Icon, color, name }, index) => (
            <div
              key={index}
              className="w-24 h-24 flex flex-col items-center justify-center bg-black/30 backdrop-blur-md rounded-xl shadow-md hover:shadow-blue-500/40 transition transform hover:scale-105"
            >
              <Icon
                className={`${color} w-12 h-12`}
                aria-label={name}
              />
              <span className="mt-2 text-sm text-gray-300">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
