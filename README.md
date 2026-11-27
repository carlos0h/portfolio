# Portfólio de Carlos Henrique

Portfólio pessoal de um estudante de Análise e Desenvolvimento de Sistemas (IFBA).

**Site:** https://carlos0h.github.io/portfolio/

## Tecnologias

React, TypeScript, Vite, Tailwind CSS, Lucide e Vitest. As animações são em CSS, sem biblioteca extra. As fontes são servidas pelo próprio site.

## Como executar

Requer Node.js 22.12 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:5173/portfolio/
npm test           # testes
npm run build      # checagem de tipos e build em dist/
npm run preview    # serve o build
```

## Estrutura

```
src/
  components/   uma pasta por seção, mais ui/ para o que é compartilhado
  data/         perfil, projetos, tecnologias e formação
  hooks/        tema, seção ativa e revelação ao rolar
  lib/          validação e montagem do e-mail de contato (com testes)
  styles/       tokens de cor e estilos base
  types/        tipos dos dados
public/         favicon, imagem Open Graph e página 404
scripts/        fonte da imagem Open Graph
```

## Como atualizar o conteúdo

| O que mudar | Onde |
|---|---|
| Nome, textos do topo, e-mail, LinkedIn | `src/data/profile.ts` |
| Selo "Disponível para oportunidades" | `openToOpportunities: true` em `profile.ts` |
| Botão de currículo | coloque o PDF em `public/` e informe o nome em `resumeFile` |
| Projetos | `src/data/projects.ts` |
| Tecnologias (usadas ou em estudo) | `src/data/skills.ts` |
| Formação e cursos | `src/data/education.ts` |

O texto da seção "Sobre mim" fica em `src/components/About/About.tsx`.

## Formulário de contato

Sem configuração, o formulário abre a mensagem pronta no programa de e-mail do visitante. Para receber envios direto pelo site, crie um formulário em um serviço como o [Formspree](https://formspree.io) e informe o endpoint:

- localmente, em um arquivo `.env`: `VITE_FORM_ENDPOINT=...` (veja `.env.example`);
- no GitHub, em *Settings > Secrets and variables > Actions > Variables*, com o mesmo nome.

## Publicação

Cada push na branch `main` executa os testes, gera o build e publica no GitHub Pages (`.github/workflows/deploy.yml`).

Para usar domínio próprio, troque `base` em `vite.config.ts` para `/` e ajuste as URLs em `index.html` e `public/404.html`.
