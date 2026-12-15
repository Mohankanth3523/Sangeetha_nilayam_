import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { SectionHeading } from '../components/SectionHeading';
import { EventCard } from '../components/EventCard';
import { Kolam } from '../components/Ornaments';

export function CelebrationSchedule() {
  const { t } = useLanguage();
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="section-pad relative scroll-mt-16 overflow-hidden silk-saffron">
      <Kolam className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 text-white/25" />
      <Kolam className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 text-white/25" />
      <div className="container-wide relative">
        <SectionHeading id="schedule-title" eyebrow={t.schedule.eyebrow} title={t.schedule.heading} tone="saffron" />
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {invitation.events.map((day, i) => (
            <EventCard key={day.id} day={day} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
