import { education, experiences, resources } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
        <h2 id="experience-heading" className="title">Parcours</h2>

        <ol className="mt-10">
          {experiences.map((exp) => (
            <li key={exp.id} id={`experience-item-${exp.id}`} className="grid gap-3 border-t border-line py-8 md:grid-cols-[14rem_1fr] md:gap-10">
              <p className="font-medium text-muted">{exp.period}</p>
              <div>
                <h3 className="text-3xl leading-tight">{exp.role}</h3>
                <p className="mt-1 text-lg font-medium text-link">{exp.company}</p>
                <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
                  {exp.description.map((d) => <li key={d}>{d}</li>)}
                </ul>
                <p className="mt-4 text-[.9375rem] text-muted">{exp.skills.join(', ')}</p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="mt-10 text-4xl">Formation</h3>
        <ol className="mt-6">
          {education.map((edu) => (
            <li key={edu.id} id={`education-item-${edu.id}`} className="grid gap-3 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10">
              <p className="font-medium text-muted">{edu.period}</p>
              <div>
                <h4 className="font-display text-2xl leading-tight">{edu.degree}</h4>
                <p className="mt-1 font-medium text-link">{edu.school}</p>
                {edu.details && <p className="mt-3 max-w-[68ch] leading-relaxed text-muted">{edu.details}</p>}
              </div>
            </li>
          ))}
        </ol>

        <div className="grid gap-3 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10">
          <h3 className="text-base font-medium text-muted" style={{ fontFamily: 'inherit' }}>Personne de référence</h3>
          {resources.map((r) => (
            <p key={r.name} className="leading-relaxed">
              <strong className="font-semibold">{r.name}</strong>, {r.role}, {r.company}
              <br />
              <span className="text-muted">{r.phone}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
