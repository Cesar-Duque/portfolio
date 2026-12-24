import type { Project } from "@/types"

const featured: Project[] = [
  {
    id:"mawari", slug:"mawari", title:"Mawari",
    summary:"Site de um restaurante japonês fictício. A rolagem gira uma mesa com seis pratos, e cada um muda a cor da página.",
    description:"Em cada prato, um hashi desce, pega uma peça e sobe com ela. A reserva sai pronta em uma mensagem de WhatsApp. A página é um único arquivo HTML, sem framework. As fotos foram geradas por IA.",
    tags:["JavaScript","Animação com scroll","Imagens com IA"], highlights:["Mesa giratória","Reserva pelo WhatsApp"],
  },
  {
    id:"fio", slug:"fio", title:"Fio",
    summary:"Site de uma cafeteria fictícia. Um fio de café desce com a rolagem, dá a volta nas xícaras e enche cada bebida.",
    description:"O café é desenhado em Canvas: balança quando você encosta nele e volta para trás quando você rola para cima. As louças são imagens geradas por IA. A página não usa framework e respeita a preferência de movimento reduzido.",
    tags:["JavaScript","Canvas","Imagens com IA"], highlights:["Café em Canvas","Fio que reage ao toque"],
  },
  {
    id:"estirao", slug:"estirao", title:"Estirão",
    summary:"Site conceito de uma transportadora. A rolagem dirige um caminhão de São Paulo a Florianópolis, da madrugada à noite.",
    description:"O caminhão, a pista e as rodas são desenhados em Canvas e andam na mesma medida, para a frente e para trás. Mais abaixo, a lateral do baú some e a carga entra conforme o serviço. O pedido de cotação sai pronto em uma mensagem de WhatsApp. A página não usa framework, e as fotos foram geradas por IA.",
    tags:["JavaScript","Canvas","Imagens com IA"], highlights:["Viagem guiada pela rolagem","Baú que enche na tela"],
  },
  {
    id:"pulse", slug:"gitpulse", title:"GitPulse",
    summary:"Compare dois perfis do GitHub e veja como os repositórios e as linguagens mudaram ao longo do tempo.",
    description:"Para compartilhar a análise sem precisar de uma captura de tela, o painel gera uma imagem em PNG diretamente no navegador.",
    tags:["React","TypeScript","Recharts"], highlights:["Filtros por linguagem e ano","Exportação em PNG"],
  },
  {
    id:"radar", slug:"uptime-radar", title:"Uptime Radar",
    summary:"Acompanhe a disponibilidade de sites e identifique picos de latência. A demonstração usa dados simulados.",
    description:"Um serviço em segundo plano testa os endereços HTTPS e grava as medições no PostgreSQL. O painel reúne o histórico de resposta e a duração de cada incidente.",
    tags:["ASP.NET Core","PostgreSQL","Docker"], highlights:["Monitoramento HTTPS","Histórico de incidentes"],
  },
  {
    id:"mock", slug:"mockforge", title:"MockForge",
    summary:"Gere dados fictícios em português brasileiro e repita o mesmo cenário para investigar uma falha.",
    description:"Uma semente fixa permite gerar os mesmos registros a cada execução. Os dados podem ser criados no navegador ou pela API em .NET.",
    tags:[".NET","OpenAPI","JavaScript"], highlights:["Dados em português","Geração reproduzível"],
  },
].map((item):Project=>({
  ...item, featured:true, role:"Desenvolvedor full stack", year:2026, status:"live",
  links:[
    {label:"Abrir demo",type:"demo",url:`https://cesar-duque.github.io/${item.slug}/`},
    {label:"Código",type:"github",url:`https://github.com/Cesar-Duque/${item.slug}`},
  ]
}))

export const projects: Project[] = [
  {
    id:"axiom", slug:"axiom", title:"AXIOM", featured:true,
    summary:"Delegue tarefas de programação a agentes de IA, confira os testes e revise as alterações antes de aprovar o commit.",
    description:"No AXIOM, você escolhe o repositório e o modelo de linguagem, descreve a tarefa em português e confere quais arquivos serão enviados. O código é verificado em um ambiente isolado na sua máquina. Depois da revisão, as alterações aprovadas viram um commit em uma nova branch.",
    tags:["Agentes de IA","LLMs","GitHub"], highlights:["Revisão de código","Verificação local"],
    role:"Desenvolvedor full stack",year:2026,status:"live",
    links:[{label:"Visitar AXIOM",type:"live",url:"https://axiom.lscs.com.br/"}],
  },
  ...featured,
  {
    id: "p4",
    slug: "gestor-tarefas-laravel-react",
    featured: false,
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
    featured: false,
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
    featured: false,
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
    title: "Portfólio",
    summary: "Esta página, com relevo animado em Canvas e navegação por terminal.",
    description: "Desenhei a malha com curvas em Canvas. A animação pausa quando a capa sai de cena e respeita a preferência de movimento reduzido.",
    year: 2026,
    role: "Design e desenvolvimento",
    tags: ["React", "Canvas", "TypeScript", "Vite"],
    status: "live",
    links: [{label:"GitHub", type:"github", url:"https://github.com/Cesar-Duque/portfolio"}],
    highlights: ["Terminal interativo", "Currículo para impressão"],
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
