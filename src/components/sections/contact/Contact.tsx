import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialIcon from "@/components/ui/SocialIcon";
import { avatar } from "@/content/avatar";
import { profile } from "@/content/profile";
import ContactForm from "./ContactForm";

interface ContactProps {
  index: number;
}

export default function Contact({ index }: ContactProps) {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="relative overflow-hidden bg-ink pt-24 text-paper md:pt-36">
      <div className="container-page">
        <div className="relative">
          <SectionHeading
            index={index}
            inverted
            label="Contact"
            title={
              <>
                Let&apos;s build something <span className="accent text-brand-soft">worth sharing.</span>
              </>
            }
          />

          {/* The avatar peeks in from the side to say hi (desktop) */}
          <Reveal delay={0.2} className="pointer-events-none absolute right-0 top-14 hidden lg:block">
            <div className="relative">
              <span className="label-mono absolute -left-24 top-12 z-10 rounded-2xl rounded-br-none bg-paper px-4 py-2 text-ink">
                Say hi!
              </span>
              {/* waist-up crop of the same avatar image, fading into the background */}
              <div className="relative h-60 w-52 overflow-hidden">
                <Image
                  src={avatar.src}
                  alt=""
                  width={avatar.width}
                  height={avatar.height}
                  sizes="24rem"
                  className="absolute left-1/2 top-0 w-96 max-w-none -translate-x-[46%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent" />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-2xl font-medium tracking-tight underline decoration-paper/30 underline-offset-8 transition-colors hover:text-brand-soft hover:decoration-brand-soft md:text-3xl"
            >
              {profile.email}
            </a>
            <p className="mt-6 flex items-center gap-2 text-paper/60">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" aria-hidden="true" />
              Available for freelance projects
            </p>
            <ul className="mt-10 flex gap-3">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="grid h-12 w-12 place-items-center rounded-full border border-line-light transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </Reveal>
        </div>

        <footer className="label-mono mt-28 flex flex-col gap-4 border-t border-line-light py-8 text-paper/50 md:flex-row md:justify-between">
          <span>© {year} {profile.name}</span>
          <span>Designed &amp; built by Alok · Next.js</span>
          <a href="#top" className="hover:text-paper">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
