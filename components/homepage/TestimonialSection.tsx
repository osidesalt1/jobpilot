import Image from "next/image";

export function TestimonialSection() {
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-[1440px] px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          {/* Label */}
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Success Stories
          </p>

          {/* Quote */}
          <blockquote className="mt-6 text-xl leading-relaxed text-text-primary">
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open
            my dashboard to see interviews waiting. It feels like cheating. Had
            3 offers on the table simultaneously.&rdquo;
          </blockquote>

          {/* Author */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <Image
              src="/images/user-icon.png"
              alt="Tom Wilson"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="text-left">
              <p className="text-sm font-semibold text-text-primary">
                Tom Wilson
              </p>
              <p className="text-xs text-text-muted">Junior Developer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
