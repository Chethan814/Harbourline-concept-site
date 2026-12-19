import { EventPlanner } from "@/components/ui/event-planner";
import { PLANNER_EVENTS, PLANNER_VIBES } from "@/lib/site-data";

export function PlannerSection() {
  return (
    <section
      id="planner"
      aria-labelledby="planner-heading"
      className="bg-sand/45 section-padding scroll-mt-[4.5rem]"
    >
      <div className="container-site">
        <div className="max-w-3xl">
          <h2 id="planner-heading" data-reveal className="heading-section text-ink">
            Sketch your night
          </h2>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink/80">
            Three quick choices and you’ll have a first sketch to send us. No
            prices, no forms yet, just a place to start the conversation.
          </p>
        </div>

        <div className="mt-16 md:mt-20">
          <EventPlanner events={PLANNER_EVENTS} vibes={PLANNER_VIBES} />
        </div>
      </div>
    </section>
  );
}
