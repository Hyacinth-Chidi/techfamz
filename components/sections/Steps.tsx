import { cn } from "@/lib/utils";

const STEPS = [
  { name: "1. Consult", text: "We define the goals, users and constraints" },
  { name: "2. Design", text: "You approve the interface, scope and cost" },
  { name: "3. Engineer", text: "You review working software at every stage" },
  { name: "4. Operate", text: "We launch, monitor and keep improving" },
];

/** The four steps of a project, as arms in a row. On narrow screens they stand under each other. */
export function Steps() {
  return (
    <section className="bg-bg-secondary py-[68px] lg:py-[110px]">
      <div className="wrap">
        <h2 className="display display-2 mb-9 lg:mb-11">How we deliver</h2>
        <ol className="grid gap-1.5 lg:grid-cols-[1fr_1fr_1fr_calc(25%+46px)] lg:gap-x-0">
          {STEPS.map((step, i) => (
            <li
              key={step.name}
              className={cn(
                "arm grid content-center gap-1 pr-[92px]! pl-5! text-[0.9375rem] leading-snug [--arm-h:104px] lg:content-start lg:pt-6 lg:text-base lg:[--arm-h:150px]",
                i > 0 && "lg:arm-next lg:pr-[96px]! lg:pl-[124px]!",
                i === 0 ? "bg-brand text-white lg:pr-[124px]!" : "bg-text-primary text-bg-primary"
              )}
            >
              <h3 className="display text-xl leading-tight text-inherit xl:text-[1.4375rem]">{step.name}</h3>
              <p className="text-inherit">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
