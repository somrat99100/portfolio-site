import SectionReveal from "@/components/SectionReveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="relative px-6 py-20">
      <div className="glass mx-auto grid max-w-6xl grid-cols-2 gap-8 rounded-3xl p-10 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <SectionReveal key={stat.label} delay={i * 0.08} className="text-center">
            <div className="text-3xl font-bold gradient-text sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-sm text-muted">{stat.label}</p>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
