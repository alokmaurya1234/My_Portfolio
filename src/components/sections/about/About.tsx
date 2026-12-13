import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { interests, metrics } from "@/content/about";
import { STAGGER } from "@/lib/motion";

interface AboutProps {
  index: number;
}

export default function About({ index }: AboutProps) {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="container-page">
        <SectionHeading
          index={index}
          sticker="dumbbell"
          label="About"
          title={
            <>
              Figure it out. <span className="accent text-brand">Make it feel good.</span>
            </>
          }
        />

        {/* Intro */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="space-y-6 text-lead text-ink/75 lg:col-span-8 lg:col-start-1">
            <p>
              I&apos;m Alok, a full-stack developer from Bangalore. I build fast, modern websites with React, Next.js
              and Node.js, and lately I spend a lot of time experimenting with generative AI.
            </p>
            <p>
              I&apos;m also a content creator. Filming and editing taught me that people feel a website before they
              read it, so I care as much about motion, rhythm and detail as I do about clean code.
            </p>
          </Reveal>

        </div>

        {/* Metrics: like the numbers slide in a pitch deck */}
        <dl className="mt-24 grid border-t border-line sm:grid-cols-3">
          {metrics.map((metric, i) => (
            <Reveal key={metric.label} delay={i * STAGGER} className="flex flex-col border-b border-line py-8 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
              <dt className="label-mono order-2 mt-3 text-ink/60">{metric.label}</dt>
              <dd className="text-[clamp(3rem,7vw,6rem)] font-semibold leading-none tracking-[-0.06em] text-brand">
                {metric.value}
              </dd>
            </Reveal>
          ))}
        </dl>

        {/* Off-screen: the person behind the code */}
        <div className="mt-28">
          <h3 className="label-mono text-ink/55">Off-screen</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {interests.map((interest, i) => (
              <Reveal key={interest.title} delay={i * STAGGER} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl bg-ink p-7 text-paper transition-transform duration-500 ease-out-expo hover:-translate-y-1.5">
                  <span className="label-mono text-paper/50">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className="mt-10 text-3xl font-semibold tracking-[-0.04em]">{interest.title}</h4>
                  <p className="mt-3 flex-1 leading-relaxed text-paper/70">{interest.description}</p>
                  {interest.link && (
                    <a
                      href={interest.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label-mono mt-8 text-brand-soft underline-offset-4 hover:underline"
                    >
                      {interest.link.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
