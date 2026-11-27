import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Linguagens',
    skills: [
      { name: 'Java' },
      { name: 'C' },
      { name: 'SQL' },
      { name: 'JavaScript', learning: true },
      { name: 'Python', learning: true },
    ],
  },
  {
    title: 'Desenvolvimento',
    skills: [
      { name: 'Programação Orientada a Objetos' },
      { name: 'Java Swing' },
      { name: 'Maven' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JUnit 5' },
      { name: 'Back-end', learning: true },
      { name: 'Spring Boot', learning: true },
    ],
  },
  {
    title: 'Banco de dados',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'Modelagem de dados' },
      { name: 'Hibernate e JPA' },
      { name: 'Flyway' },
      { name: 'Spring Data JPA', learning: true },
    ],
  },
  {
    title: 'Ferramentas e ambiente',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Linux (Fedora)' },
      { name: 'NetBeans' },
      { name: 'Visual Studio Code' },
      { name: 'IntelliJ IDEA' },
    ],
  },
  {
    title: 'Fundamentos e engenharia',
    skills: [
      { name: 'Estruturas de dados' },
      { name: 'Algoritmos' },
      { name: 'Engenharia de Software' },
      { name: 'Levantamento de requisitos' },
      { name: 'UML' },
      { name: 'Diagramas de sequência' },
      { name: 'Diagramas de comunicação' },
    ],
  },
  {
    title: 'Áreas que estou explorando',
    skills: [
      { name: 'Inteligência Artificial e agentes', learning: true },
      { name: 'Cybersecurity', learning: true },
    ],
  },
]
