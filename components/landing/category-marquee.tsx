import { TASK_CATEGORIES } from "@/lib/constants";

export const CategoryMarquee = () => {
  const items = [...TASK_CATEGORIES, ...TASK_CATEGORIES];

  return (
    <section aria-label="Task categories" className="relative py-16 sm:py-20">
      <p className="text-center text-[13px] text-white/40">
        Funded tasks across every kind of online work
      </p>
      <div className="landing-marquee-mask relative mt-6 overflow-hidden">
        <ul className="landing-marquee flex w-max gap-3">
          {items.map((category, i) => (
            <li
              key={`${category}-${i}`}
              aria-hidden={i >= TASK_CATEGORIES.length}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/[0.07] bg-white/[0.025] px-5 py-2.5 text-[15px] text-white/60"
            >
              <span className="size-1 rounded-full bg-gradient-to-r from-[#ffc46b] to-[#ff3d6e]" />
              {category}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
