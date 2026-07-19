import SectionReveal from "@/components/SectionReveal";
import { skills } from "@/lib/data";
import SkillBar from "@/components/SkillBar";

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Skills</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Tools I use to get your work done
          </h2>
        </SectionReveal>

        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-7 sm:grid-cols-2">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={(i % 10) * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}
