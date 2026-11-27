import { GraduationCap } from 'lucide-react'
import { courses, education } from '../../data/education'
import { Section } from '../ui/Section'

export function Education() {
  return (
    <Section id="formacao" title="Formação">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="h-fit rounded-2xl border border-line bg-surface p-7 sm:p-9">
          <GraduationCap size={28} className="text-accent" aria-hidden="true" />
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">{education.course}</h3>
          <p className="mt-3 text-muted">{education.institution}</p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm">
            <span className="size-2 rounded-full bg-amber-400" aria-hidden="true" />
            {education.status}
          </p>
        </div>
        {courses.length > 0 && (
          <div>
            <h3 className="text-lg font-medium">Cursos complementares</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {courses.map((course) => (
                <li key={course.name} className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <p>{course.name}</p>
                    <p className="text-sm text-muted">{course.provider}</p>
                  </div>
                  <span className="whitespace-nowrap text-sm text-muted">{course.hours} horas</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  )
}
