# Cesar Duque · Portfólio

[Ver o portfólio](https://cesar-duque.github.io/portfolio/)

Site pessoal feito com React, TypeScript e Vite. A capa usa Canvas e respeita a preferência de movimento reduzido. O currículo em `#curriculo` pode ser impresso ou salvo em PDF pelo navegador.

## Projetos em destaque

- [AXIOM](https://axiom.lscs.com.br/) permite delegar tarefas a agentes de IA e revisar as mudanças antes do commit.
- [Mawari](https://cesar-duque.github.io/mawari/) é o site de um restaurante japonês fictício, com uma mesa que gira na rolagem.
- [Fio](https://cesar-duque.github.io/fio/) é o site de uma cafeteria fictícia, com um fio de café que desce pela página.
- [Estirão](https://cesar-duque.github.io/estirao/) é o site conceito de uma transportadora, em que a rolagem dirige um caminhão de São Paulo a Florianópolis.
- [GitPulse](https://cesar-duque.github.io/gitpulse/) compara perfis públicos do GitHub.
- [Uptime Radar](https://cesar-duque.github.io/uptime-radar/) mostra latência e incidentes com dados simulados.
- [MockForge](https://cesar-duque.github.io/mockforge/) gera dados de teste em português.

Abra o terminal com Ctrl + K ou ⌘ + K e digite `help`, `projects` ou `open gitpulse`.

## Desenvolvimento

Use Node.js 22.12 ou superior. Execute `npm ci` e `npm run dev`. Para validar os tipos e gerar a pasta dist, execute `npm run build`. O workflow de deploy publica a branch main no GitHub Pages.

Os dados ficam em src/data e as capturas ficam em public. Para atualizar a seleção, altere os itens em destaque em src/data/projects.ts e inclua uma imagem PNG com o nome do slug de cada projeto.

