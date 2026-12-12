import { FaReact, FaNodeJs } from "react-icons/fa6";
import { FaJs, FaDiscord, FaTelegram } from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiMui,
} from "react-icons/si";
import { useTheme } from "hooks/useTheme";

// Python has no Icon: it is drawn from /icons/python.svg
const skills = [
  { name: "React", category: "Frontend", Icon: FaReact, color: "#61DAFB", lightColor: "#0284c7" },
  { name: "JavaScript", category: "Frontend", Icon: FaJs, color: "#F0DB4F", lightColor: "#b58900" },
  { name: "Tailwind", category: "Frontend", Icon: SiTailwindcss, color: "#38BDF8", lightColor: "#0284c7" },
  { name: "Material UI", category: "Frontend", Icon: SiMui, color: "#0081CB" },
  { name: "Node.js", category: "Backend", Icon: FaNodeJs, color: "#3C873A" },
  { name: "Express.js", category: "Backend", Icon: SiExpress, color: "#e6edf3", lightColor: "#24292f" },
  { name: "Python", category: "Bot" },
  { name: "Django", category: "Backend", Icon: SiDjango, color: "#44b78b", lightColor: "#1b5e43" },
  { name: "Discord.py", category: "Bot", Icon: FaDiscord, color: "#5865f2" },
  { name: "Pyrogram", category: "Bot", Icon: FaTelegram, color: "#29a9eb", lightColor: "#0284c7" },
  { name: "MongoDB", category: "Database", Icon: SiMongodb, color: "#4DB33D", lightColor: "#1e7e34" },
  { name: "MySQL", category: "Database", Icon: SiMysql, color: "#3898c8", lightColor: "#015681" },
];

const CategorySkills = ({ selectedCategory }) => {
  const { isDark } = useTheme();
  const filteredSkills = skills.filter(
    (skill) => skill.category === selectedCategory || selectedCategory === "All"
  );

  return (
    <>
      {filteredSkills.map(({ name, Icon, color, lightColor }) => (
        <div
          key={name}
          className="flex items-center lg:justify-center lg:flex-col gap-2 bg-light-gray/80 dark:bg-card-dark/80 backdrop-blur-sm p-2 rounded-lg shadow-enhanced hover:shadow-glow-blue dark:hover:shadow-glow-cyan transition-all duration-300 select-none h-fit lg:h-30 border border-blight/30 dark:border-bdark/30"
        >
          <div className="drop-shadow-lg">
            {Icon ? (
              // One svg: 30px below lg, 60px from lg (the classes beat the size attribute)
              <Icon
                size={30}
                color={isDark ? color : lightColor || color}
                className="lg:block lg:w-15 lg:h-15"
              />
            ) : (
              // Decorative: the skill name is written next to it
              <img src="/icons/python.svg" alt="" className="w-8 h-8 lg:w-15 lg:h-15" />
            )}
          </div>
          <span className="text-sm lg:text-base lg:font-medium lg:mt-2 text-shadow-enhanced">
            {name}
          </span>
        </div>
      ))}
    </>
  );
};

export default CategorySkills;
