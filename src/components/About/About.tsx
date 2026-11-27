import { profile } from '../../data/profile'
import { Section } from '../ui/Section'

const facts = [
  { term: 'Onde estou', value: profile.location },
  { term: 'Estudo', value: 'ADS no IFBA, finalizando o 3º semestre' },
  { term: 'Foco atual', value: 'Java e back-end' },
  { term: 'Inglês', value: 'Nível B2' },
]

export function About() {
  return (
    <Section id="sobre" title="Sobre mim">
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div className="max-w-2xl space-y-5 text-lg text-muted">
          <p className="text-2xl font-medium leading-snug text-ink">
            Aprendo construindo: cada projeto é um jeito de entender melhor os fundamentos por trás do código.
          </p>
          <p>
            Sou estudante de Análise e Desenvolvimento de Sistemas e estou no começo da minha trajetória em
            tecnologia. Meu interesse principal é desenvolvimento de software, em especial back-end com Java,
            orientação a objetos, banco de dados e engenharia de software.
          </p>
          <p>
            Na formação, já desenvolvi aplicações em Java com interface desktop e persistência em banco de dados,
            pratiquei estruturas de dados em C e passei pela parte que vem antes do código: levantar requisitos e
            modelar o sistema em UML.
          </p>
          <p>
            Quero usar tecnologia para resolver problemas reais. Também venho explorando Inteligência Artificial,
            agentes de IA e segurança da informação, e sigo evoluindo um projeto de cada vez.
          </p>
        </div>
        <dl className="h-fit divide-y divide-line border-y border-line">
          {facts.map((fact) => (
            <div key={fact.term} className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-sm text-muted">{fact.term}</dt>
              <dd className="text-right font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
