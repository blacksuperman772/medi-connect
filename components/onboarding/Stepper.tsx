"use client";

/** Numbered progress rail for the onboarding flows. Hairlines, no pills. */
export default function Stepper({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <ol className="mb-10 flex gap-2" aria-label="Progress">
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s} className="flex-1" aria-current={active ? "step" : undefined}>
            <span
              className={`block h-0.5 transition-colors duration-500 ease-expo ${
                done || active ? "bg-ink" : "bg-hair"
              }`}
            />
            <span
              className={`mt-2.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                active ? "text-ink" : done ? "text-ink-mute" : "text-ink-mute/50"
              }`}
            >
              {s}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
