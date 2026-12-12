import { useState } from "react";

import CategorySkills from "./CategorySkills";
import CategorySelect from "./CategorySelect";

const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <section
      id="stack"
      className="flex flex-col items-center justify-center pt-20 lg:pt-24 scroll-mt-5 w-full max-w-screen-2xl"
    >
      <h2 className="text-4xl lg:text-5xl font-bold text-shadow-glow">
        My{" "}
        <span className="bg-gradient-to-r from-professional-blue to-success-green dark:from-cyber-blue dark:to-matrix-green bg-clip-text text-transparent text-shadow-none">
          Tech Stack
        </span>
      </h2>
      <p className="text-medium-gray dark:text-muted-gray text-center text-sm lg:text-base px-5 mt-5 text-shadow-enhanced">
        Expert in modern web development, API design, and automation systems -
        delivering solutions that scale from MVP to enterprise.
      </p>

      <div className="flex flex-col lg:flex-row w-full">
        {/* Select Category */}
        <div className="flex lg:flex-col items-center lg:items-start justify-center gap-5 mt-10 flex-wrap px-2 lg:mx-10 lg:w-1/5">
          <CategorySelect
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>

        {/* Skills */}
        <div className="w-full grid grid-cols-2 lg:grid-cols-6 gap-5 mt-10 px-5 lg:w-4/5">
          <CategorySkills selectedCategory={selectedCategory} />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
