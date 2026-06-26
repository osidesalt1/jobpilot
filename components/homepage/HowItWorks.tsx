import Image from "next/image";

const features = [
  {
    title: "Find jobs that actually fit",
    description:
      "Search by title and location. Our AI scores every job against your profile so you see your best matches first.",
  },
  {
    title: "Know the Company Before You Apply",
    description:
      "Our agent researches each company's website — culture, tech stack, and what the role really means. Show up prepared.",
  },
  {
    title: "Keep track of every application",
    description:
      "A clear dashboard shows your stats, recent activity, and where you stand across every application.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-[1440px] px-6 py-20">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left — Text Features */}
          <div>
            <h2 className="text-[36px] font-extrabold leading-tight text-text-primary">
              Manage Your Job Search
              <br />
              With Ease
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

          {/* Right — Jobs Table Image */}
          <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
            <Image
              src="/images/jobs-lists.png"
              alt="Job listings table showing company names, match scores, salary estimates, and source badges"
              width={600}
              height={420}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
