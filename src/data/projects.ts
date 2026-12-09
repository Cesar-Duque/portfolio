import type { Project } from "@/types"

export const projects: Project[] = [
  {
    id: "p4",
    slug: "gestor-tarefas-laravel-react",
    featured: true,
    title: "Gestor de tarefas",
    summary: "Organize tarefas por categoria e divida cada entrega em subtarefas. A interface em React consome uma API Laravel com autenticação via Sanctum.",
    description:
      "Repositório completo de exemplo e estudo: gestão de tarefas (CRUD, categorização, filtros) com API backend em Laravel 8 protegida por Sanctum, e SPA em React integrada via Axios. Front estilizado com Bootstrap. Demonstra autenticação SPA completa, padrão Repository e boas práticas de separação de camadas.",
    year: 2026,
    role: "Full Stack Developer",
    tags: ["Laravel 8", "React", "Sanctum", "Bootstrap", "PHP", "MySQL"],
    status: "live",
    accentColor: "#38BDF8",
    links: [
      { label: "GitHub", url: "https://github.com/Cesar-Duque/gestor-tarefas-laravel-react", type: "github" },
    ],
    highlights: [
      "Backend Laravel 8 com autenticação SPA em Sanctum",
      "CRUD completo de tarefas com categorização e filtros",
      "Front React com Axios e Bootstrap",
      "Boilerplate ideal para iniciar projetos Laravel + React",
    ],
  },
  {
    id: "p5",
    slug: "usermanagement-dapper-api",
    featured: true,
    title: "Cadastro de usuários",
    summary: "Uma interface Angular para cadastrar, consultar e editar usuários. A API em C# usa Dapper para acessar o SQL Server.",
    description:
      "O frontend usa formulários Angular e um serviço HTTP em TypeScript. No backend, o controlador ASP.NET Core recebe as operações de cadastro e consulta e delega o acesso aos dados ao serviço de usuários.",
    year: 2025,
    role: "Backend Developer",
    tags: ["Angular", "TypeScript", "C#", "ASP.NET Core", "Dapper", "SQL Server", "REST API", "Repository Pattern"],
    status: "live",
    accentColor: "#FACC15",
    links: [
      { label: "Interface Angular", url: "https://github.com/Cesar-Duque/CrudApp.AngularDapper", type: "github" },
      { label: "API em C#", url: "https://github.com/Cesar-Duque/UserManagement.Dapper.API", type: "github" },
    ],
    highlights: [
      "Listagem, cadastro, alteração e exclusão de usuários",
      "Padrão Repository para desacoplamento de infraestrutura",
      "Conexão e persistência em SQL Server",
      "Validações básicas e tratamento de erros padronizado",
    ],
  },
  {
    id: "p6",
    slug: "bookcatalog-ef-api",
    featured: true,
    title: "Catálogo de livros",
    summary: "API em ASP.NET Core para cadastrar autores e livros e consultar os títulos de um autor com Entity Framework Core.",
    description:
      "Contraparte EF Core do projeto Dapper: API REST de gerenciamento de catálogo de livros com ASP.NET Core, Entity Framework Core e SQL Server. Modelagem de entidades relacionais, migrations e consultas LINQ tipadas. Repositório pinned no GitHub.",
    year: 2025,
    role: "Backend Developer",
    tags: ["C#", "ASP.NET Core", "Entity Framework", "SQL Server", "Migrations", "REST API"],
    status: "live",
    accentColor: "#4ADE80",
    links: [
      { label: "GitHub", url: "https://github.com/Cesar-Duque/BookCatalog.API", type: "github" },
    ],
    highlights: [
      "Modelagem de entidades relacionais com EF Core",
      "Migrations versionadas para evolução de schema",
      "Consultas LINQ tipadas e Includes para relacionamentos",
      "Complemento perfeito para comparar Dapper vs EF Core",
    ],
  },
  {
    id: "p2",
    slug: "portfolio-experimental",
    title: "Portfolio Experimental",
    summary:
      "Este portfolio: fundo WebGL com noise shader + partículas, terminal interativo e animações scroll-linked.",
    description:
      "Página pessoal construída do zero com Vite + React + TS, Three.js para shader de ruído (Simplex) + partículas estilo constelação, terminal emulado com comandos de navegação e animações em Framer Motion com respeito a prefers-reduced-motion. 100% client-side para deploy no GitHub Pages.",
    year: 2026,
    role: "Design & Development",
    tags: ["React", "Three.js", "Framer Motion", "Vite", "Tailwind", "TypeScript"],
    status: "live",
    accentColor: "#60A5FA",
    links: [
      { label: "Abrir portfólio", url: "https://cesar-duque.github.io/portfolio/", type: "live" },
      { label: "GitHub", url: "https://github.com/Cesar-Duque/portfolio", type: "github" },
    ],
    highlights: [
      "Fundo WebGL com shader de ruído + partículas interligadas estilo constelação",
      "Terminal emulado com comandos (whoami, stack, open, projects, goto, etc)",
      "Scroll-linked animations com respeito a prefers-reduced-motion",
      "Deploy contínuo no GitHub Pages via Actions",
    ],
  },
  {
    id: "p7",
    slug: "gestao-estoque-php",
    title: "Gestão de Estoque PHP",
    summary:
      "Sistema de controle de estoque em PHP puro com CRUD completo e relatórios.",
    description:
      "Repositório pessoal de estudo e demonstração: sistema básico de gestão de estoque em PHP sem frameworks pesados, com operações CRUD para produtos, movimentações e geração de relatórios simples. Criado em setembro de 2026.",
    year: 2026,
    role: "Full Stack Developer",
    tags: ["PHP", "MySQL", "JavaScript", "CRUD", "Relatórios"],
    status: "wip",
    accentColor: "#F87171",
    links: [
      { label: "GitHub", url: "https://github.com/Cesar-Duque/gestao-estoque", type: "github" },
    ],
    highlights: [
      "CRUD completo de produtos e categorias",
      "Controle de entradas e saídas com cálculo de saldo automático",
      "Relatórios de movimentação e estoque atual",
      "Projeto PHP puro para entendimento da pilha sem frameworks",
    ],
  },
  {
    id: "p8",
    slug: "agenda-php",
    title: "Agenda PHP",
    summary:
      "Aplicação de agenda (contatos e compromissos) em PHP com persistência em banco.",
    description:
      "Repositório de estudo: aplicação de agenda em PHP com cadastro e consulta de contatos/compromissos, autenticação básica e listagem com filtros. Mantida como referência de linguagem e demonstrativo de padrões.",
    year: 2026,
    role: "Desenvolvimento",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    status: "archived",
    accentColor: "#C084FC",
    links: [
      { label: "GitHub", url: "https://github.com/Cesar-Duque/agenda", type: "github" },
    ],
    highlights: [
      "Cadastro e edição de contatos",
      "Gerenciamento de compromissos com data e hora",
      "Autenticação básica de usuários",
      "Filtros e busca textual em listagens",
    ],
  },
]
