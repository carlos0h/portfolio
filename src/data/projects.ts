import type { AcademicProject, Project } from '../types'

// Só descreva o que existe no código. O que for planejado deve estar claro no texto.
export const projects: Project[] = [
  {
    id: 'matchrh',
    name: 'MatchRH',
    summary:
      'Sistema desktop para triagem e gestão de currículos e candidatos em processos seletivos de Recursos Humanos.',
    problem: 'Organizar candidatos e currículos para a triagem não depender de arquivos espalhados.',
    featuresLabel: 'O que já está implementado',
    features: [
      'Tela de login com autenticação',
      'Cadastro, listagem, edição e remoção de usuários',
      'Validação de CPF, senha e login duplicado',
      'Persistência em PostgreSQL com migrations versionadas',
      'Testes automatizados com JUnit 5',
    ],
    stack: ['Java', 'Swing', 'Maven', 'PostgreSQL', 'Hibernate/JPA', 'Flyway', 'Spring Boot', 'Spring Data JPA'],
    status: 'Em desenvolvimento',
    repoUrl: 'https://github.com/carlos0h/pgr03CarlosHenriqueJr',
    note: 'Vagas e cálculo de compatibilidade estão especificados nos requisitos, ainda sem implementação.',
  },
  {
    id: 'medistock',
    name: 'MediStock',
    summary:
      'Aplicativo web instalável que acompanha o estoque de medicamentos de uma pessoa e avisa antes de acabar.',
    problem: 'Perceber tarde demais que um remédio de uso contínuo está no fim.',
    featuresLabel: 'O que está no código',
    features: [
      'Contas com e-mail e senha, com dados isolados por pessoa',
      'Estimativa de quantos dias o estoque ainda dura',
      'Alertas, histórico de compras e ajuste de estoque',
      'Mensagem de reposição para enviar à farmácia pelo WhatsApp',
      'Envio diário de notificações push',
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'PWA', 'Supabase', 'PostgreSQL', 'TypeScript'],
    status: 'Em desenvolvimento',
    note: 'Repositório privado no momento. O envio real das notificações ainda precisa ser validado.',
  },
  {
    id: 'todo',
    name: 'To-Do List',
    summary: 'Gerenciador de tarefas feito para praticar os fundamentos do desenvolvimento web, sem frameworks.',
    problem: 'Manter tarefas de trabalho, estudo e vida pessoal organizadas, com o prazo à vista.',
    featuresLabel: 'Funcionalidades',
    features: [
      'Adicionar, concluir, editar e excluir tarefas',
      'Contador de tarefas pendentes',
      'Filtros por situação e categorias',
      'Prazos, com destaque para o que está atrasado',
      'Dados salvos no navegador com localStorage',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    status: 'Funcional',
    repoUrl: 'https://github.com/carlos0h/To-Do-List-',
  },
  {
    id: 'sesmt',
    name: 'Assistente de IA para SESMT',
    summary: 'Conceito de assistente para consultas sobre Segurança e Saúde no Trabalho, baseado em documentos.',
    problem: 'Achar respostas em Normas Regulamentadoras e documentos extensos, com a fonte à vista.',
    featuresLabel: 'O que a proposta prevê',
    features: [
      'Usar PDFs e Normas Regulamentadoras como base de conhecimento',
      'Responder perguntas citando as fontes consultadas',
      'Avisar quando a resposta não está nos documentos',
      'Integração com WhatsApp em uma etapa futura',
    ],
    stack: ['Inteligência Artificial', 'Documentos PDF'],
    status: 'Ideia em estudo',
    note: 'Projeto conceitual, ainda sem implementação publicada.',
  },
]

export const academicProjects: AcademicProject[] = [
  {
    name: 'ExpTree',
    description:
      'Interpretador de expressões matemáticas com árvore binária, conversão para pós-fixa (Shunting-yard), avaliação e derivação simbólica. Apresentado em seminário do IFBA.',
    stack: 'C',
  },
  {
    name: 'Agendamento para barbearia',
    description: 'Agendamentos em lista ligada, com persistência em arquivo binário e organização com CMake.',
    stack: 'C, CMake',
  },
  {
    name: 'Atendimento bancário',
    description: 'Simulação de atendimento para praticar filas e pilhas, dividida em módulos.',
    stack: 'C',
    url: 'https://github.com/carlos0h/PROJETO-ATENDIMENTO-SISTEMA-BANCARIO-',
  },
  {
    name: 'Charme',
    description:
      'Back-end de e-commerce para floricultura, em desenvolvimento, com Spring Security, JWT e PostgreSQL em Docker.',
    stack: 'Java, Spring Boot',
  },
  {
    name: 'Biblioteca',
    description: 'Controle de livros, usuários e empréstimos, separado em camadas de modelo e serviço.',
    stack: 'Java',
    url: 'https://github.com/carlos0h/Biblioteca-Java',
  },
  {
    name: 'Simulador de batalha',
    description: 'Jogo de terminal para praticar herança e polimorfismo entre personagens e monstros.',
    stack: 'Java, Maven',
    url: 'https://github.com/carlos0h/Simulador-de-Batalha',
  },
]
