import { m } from 'framer-motion';
import type { Person } from '../config/invitation';
import { useLanguage } from '../context/LanguageContext';
import { invitation } from '../config/invitation';
import { JasmineString } from './Ornaments';

interface Group {
  label: string;
  people: { name: string; role?: string }[];
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } } };

/** Family names, revealed generation by generation. Names come only from the config. */
export function FamilySection() {
  const { t } = useLanguage();
  const f = invitation.family;
  const asPeople = (list: Person[]) => list.map((p) => ({ name: p.name }));

  const groups: Group[] = [
    {
      label: t.family.grandparents,
      people: [
        { name: f.grandfather.name, role: t.family.grandfather },
        { name: f.grandmother.name, role: t.family.grandmother },
      ],
    },
    { label: t.family.parents, people: asPeople(f.parents) },
    { label: t.family.members, people: asPeople(f.members) },
    { label: t.family.children, people: asPeople(f.children) },
  ];

  return (
    <div className="relative space-y-6">
      {groups.map((g, gi) => (
        <m.div
          key={g.label}
          className="relative glass-dark rounded-3xl px-5 py-6 text-center shadow-[0_20px_50px_-25px_rgb(0_0_0/0.7)]"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
        >
          <m.p variants={item} className="eyebrow mb-4 text-turmeric!">
            {g.label}
          </m.p>
          <ul className={`flex flex-wrap justify-center gap-x-8 gap-y-4 ${gi === 0 ? 'sm:gap-x-14' : ''}`}>
            {g.people.map((p) => (
              <m.li key={p.name} variants={item} className="flex flex-col items-center">
                {/* names are shown exactly as supplied, in both languages */}
                <span lang="en" className="font-display text-xl text-jasmine sm:text-2xl">
                  {p.name}
                </span>
                {p.role && <span className="mt-0.5 text-sm text-zari/85">{p.role}</span>}
              </m.li>
            ))}
          </ul>
          {gi < groups.length - 1 && <JasmineString vertical className="absolute -bottom-6 left-1/2 h-6 w-2 -translate-x-1/2" />}
        </m.div>
      ))}
    </div>
  );
}
