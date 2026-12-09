import type { ExperienceItem } from "@/types"

export const experience: ExperienceItem[] = [
  {
    id: "e-1",
    company: "iMoth",
    role: "Desenvolvedor Full Stack Júnior",
    period: "2026",
    startDate: "2026-01-01",
    location: "Presencial",
    remote: false,
    description:
      "Na iMoth, desenvolvi sistemas administrativos e plataformas web com Laravel e React. Trabalhei com integrações de APIs e gateways de pagamento em projetos de clientes.",
    stack: ["Laravel", "PHP", "React", "Inteligência Artificial", "IA-first"],
    achievements: [
      "Desenvolvimento e manutenção de sistemas administrativos e plataformas web personalizadas em Laravel + React",
      "Aplicação da metodologia IA-first: integração de Chatbots, automação de tarefas e features inteligentes em sistemas do zero",
      "Construção de interfaces e componentes reutilizáveis em React para sistemas e apps multiplataforma",
      "Migração e integração de sistemas de terceiros, APIs e gateways de pagamento",
      "Participação em projetos de e-commerce, sistemas administrativos e ERPs com foco em resultado do cliente",
    ],
  },
  {
    id: "e0",
    company: "Printer Trace",
    role: "Full Stack Developer & Analista de Dados",
    period: "2025 — Atual",
    startDate: "2025-01-01",
    endDate: "2026-12-31",
    location: "Remoto",
    remote: true,
    description:
      "Atuação na Printer Trace, plataforma de MPS (Managed Print Services) com mais de 20 anos de mercado e 1000+ clientes e 50 mil+ dispositivos gerenciados. Desenvolvimento full-stack e análise de dados em ambiente de alta disponibilidade: coleta, relatórios inteligentes, dashboards e integrações BI com Looker.",
    stack: [
      "Laravel",
      "PHP",
      "Vue.js",
      "Docker",
      "PostgreSQL",
      "Google Looker",
    ],
    achievements: [
      "Desenvolvimento e manutenção de módulos do painel SaaS e on-premises em Laravel + Vue para gestão de frotas de impressão",
      "Construção de dashboards analíticos e relatórios customizados no Google Looker (Data Studio), conectando dados de milhares de dispositivos",
      "Infraestrutura com Docker para ambientes consistentes e pipelines de integração",
      "Queries analíticas em PostgreSQL para consumo, volume e métricas por cliente",
      "Integrações de dados e BI com Power BI, Tableau e outras plataformas",
    ],
  },
  {
    id: "e1",
    company: "Vilainfo",
    role: "Full Stack Developer · Estágio",
    period: "2024 — 2025",
    startDate: "2024-01-01",
    endDate: "2025-12-31",
    location: "Remoto",
    remote: true,
    description:
      "Atuação direta no desenvolvimento de uma plataforma educacional de ponta a ponta, unindo front-end Angular, back-end em C# ASP.NET Core e banco de dados PostgreSQL. Entrega de módulos centrais usados por alunos em processo de preparação para provas e vestibulares.",
    stack: ["Angular", "TypeScript", "C#", "ASP.NET Core", "PostgreSQL", "REST APIs"],
    achievements: [
      "Implementação do módulo de simulados com correção automática e estatísticas por assunto",
      "Sistema de gamificação (rankings, conquistas, progresso) integrado a todas as áreas",
      "Módulo de flashcards com algoritmo de repetição espaçada (SM-2 inspired)",
      "Planejador de estudos inteligente com sugestões personalizadas por usuário",
      "Integração front/back via REST APIs padronizadas em ambiente ágil Scrum",
    ],
  },
  {
    id: "e2",
    company: "Universidade Vila Velha (UVV)",
    role: "Analista de Suporte & Infraestrutura de TI · Estágio",
    period: "2022 — 2024",
    startDate: "2022-01-01",
    endDate: "2024-12-31",
    location: "Presencial",
    remote: false,
    description:
      "Estágio de dois anos em infraestrutura de TI de uma universidade, atuando com suporte técnico direto a usuários, manutenção de sistemas, configuração de ambientes, rede e monitoramento proativo. Base sólida para entender sistemas por dentro antes de escrevê-los.",
    stack: ["Zabbix", "Windows Server", "Redes", "Documentação Técnica"],
    achievements: [
      "Monitoramento de ativos e serviços com Zabbix, reduzindo indisponibilidades por queda não detectada",
      "Manutenção e configuração de ambientes para laboratórios e salas de aula",
      "Documentação de processos de suporte e roteiros de troubleshooting",
      "Suporte técnico presencial a professores e funcionários em sistemas acadêmicos",
    ],
  },
]
