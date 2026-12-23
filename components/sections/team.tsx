import Image from "next/image";
import { TEAM } from "@/lib/site-data";

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-paper section-padding scroll-mt-[4.5rem]"
    >
      <div className="container-site">
        <h2 id="team-heading" data-reveal className="heading-section max-w-3xl text-ink">
          Four people who notice the candle height
        </h2>
        <p className="caption mt-5">Sample names, stock portraits.</p>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <article key={member.name} className={i % 2 === 1 ? "lg:mt-16" : undefined}>
              <Image
                src={member.image}
                alt={member.alt}
                width={member.width}
                height={member.height}
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, calc(100vw - 48px)"
                className="aspect-[4/5] h-auto w-full object-cover"
              />
              <h3 className="mt-5 font-heading text-2xl font-normal tracking-tight text-ink">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{member.role}</p>
              <p className="mt-3 font-heading text-[1.0625rem] italic leading-snug text-ink/80">
                {member.humanLine}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
