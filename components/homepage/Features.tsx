import Image from "next/image";

const features = [
  {
    title: "Understand your match score",
    description:
      "Every job gets a 0-100 score. See exactly which skills match and what gaps to address — no guessing.",
  },
  {
    title: "AI-Powered Job Matching",
    description:
      "GPT-4o reads your profile and each job description, then explains in plain language why you're a fit.",
  },
  {
    title: "Focus on the right roles",
    description:
      "Filter and sort by match score. Spend your time on the jobs where you have the best shot.",
  },
];

export function Features() {
  return (
    <section className="bg-surface-secondary">
      <div className="mx-auto max-w-[1440px] px-6 py-20">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left — Agent Log Image */}
          <div className="overflow-hidden rounded-xl border border-border bg-overlay shadow-lg">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-border-muted px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-error" />
                <span className="h-3 w-3 rounded-full bg-warning" />
                <span className="h-3 w-3 rounded-full bg-success" />
              </div>
              <span className="ml-3 text-xs text-text-muted">agent_log.ts</span>
            </div>
            <div className="bg-overlay-dark p-5">
              <Image
                src="/images/agnet-log.png"
                alt="Terminal output showing JobPilot agent scanning, filtering, and tailoring job matches"
                width={560}
                height={260}
                className="w-full"
              />
            </div>
          </div>

          {/* Right — Text Features */}
          <div>
            <h2 className="text-[36px] font-extrabold leading-tight text-text-primary">
              Apply With More
              <br />
              Confidence, Every Time
            </h2>
            <div className="mt-10 space-y-8">
              {features.map((feature) => (
                <div key={feature.title}>
                  <h3 className="text-base font-semibold text-text-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
