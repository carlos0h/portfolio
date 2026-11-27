export interface Profile {
  name: string
  role: string
  intro: string
  location: string
  github: string
  /** Deixe vazio para esconder o link. */
  linkedin: string
  email: string
  /** Mostra o selo de disponibilidade no topo. */
  openToOpportunities: boolean
  /** Nome de um PDF colocado em public/ (ex.: "curriculo.pdf"). Vazio esconde o botão. */
  resumeFile: string
}

export type ProjectStatus = 'Em desenvolvimento' | 'Funcional' | 'Ideia em estudo'

export interface Project {
  id: 'matchrh' | 'medistock' | 'todo' | 'sesmt'
  name: string
  summary: string
  problem: string
  featuresLabel: string
  features: string[]
  stack: string[]
  status: ProjectStatus
  repoUrl?: string
  demoUrl?: string
  note?: string
}

export interface AcademicProject {
  name: string
  description: string
  stack: string
  url?: string
}

export interface Skill {
  name: string
  /** true: ainda em estudo; ausente: já usada em projeto ou disciplina. */
  learning?: boolean
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}
